import {expect, test} from '@playwright/test';

declare const axe: typeof import('axe-core');

const story = (id: string): string => `/iframe.html?viewMode=story&id=${id}`;

test('all Canvas stories exclude legacy API markup', async ({page, request}) => {
    test.setTimeout(300_000);
    const index: {entries: Record<string, {type: string; id: string}>} = await (
        await request.get('/index.json')
    ).json();
    const pageErrors: string[] = [];

    page.on('pageerror', (error) => pageErrors.push(error.message));

    for (const entry of Object.values(index.entries).filter(
        (item) => item.type === 'story',
    )) {
        pageErrors.length = 0;
        await page.goto(story(entry.id), {waitUntil: 'domcontentloaded'});
        await page.waitForTimeout(20);

        const legacy = await page.evaluate(() => {
            const nodes = [
                ...document.querySelectorAll('table[tuiDocAPI], table#api, tui-doc-demo'),
            ];

            return nodes.some((node) => getComputedStyle(node).display !== 'none');
        });

        expect(pageErrors, entry.id).toEqual([]);
        expect(legacy, entry.id).toBe(false);
    }
});

test('intro links resolve in the Storybook index', async ({page, request}) => {
    const index: {entries: Record<string, {type: string}>} = await (
        await request.get('/index.json')
    ).json();

    for (const id of ['начало-работы--all', 'обзор-системы--all']) {
        await page.goto(story(id));
        const links = page.locator('otus-page-shell a[href*="path="]');
        await expect(links.first()).toBeVisible();
        for (const link of await links.all()) {
            const path = new URL(
                await link.evaluate((a: HTMLAnchorElement) => a.href),
            ).searchParams.get('path')!;
            const [, type, key] = path.split('/');
            expect.soft(index.entries[key!]?.type, path).toBe(type);
        }
    }
});

test('copy link opens the manager even from the preview', async ({page}) => {
    await page.goto(story('начало-работы--all'));
    await expect(page.locator('otus-page-shell')).toBeVisible();
    await page.evaluate(() => {
        Object.defineProperty(navigator, 'clipboard', {
            configurable: true,
            value: {
                writeText: (url: string) => {
                    document.title = decodeURIComponent(url);
                },
            },
        });
    });
    await page.getByRole('button', {name: 'Копировать ссылку'}).click();
    await expect(page).toHaveTitle(/\/\?path=\/story\/начало-работы--all$/);
    await page.evaluate(() => {
        navigator.clipboard.writeText = async () => {
            throw new Error('Clipboard unavailable');
        };
    });
    await page.getByRole('button', {name: 'Ссылка скопирована'}).click();
    await expect(
        page.getByRole('button', {name: 'Не удалось скопировать'}),
    ).toBeVisible();
});

test('skip link and logo keep focus inside the story', async ({page}) => {
    await page.setViewportSize({width: 1440, height: 900});
    await page.goto('/?path=/story/navigation-otus-experiment--student');
    const frame = page.frameLocator('#storybook-preview-iframe');
    for (const name of ['К содержимому', 'Центральный университет']) {
        await frame.getByRole('link', {name, exact: true}).press('Enter');
        await expect(frame.locator('#navigation-content')).toBeFocused();
    }
});

test('API editors and typography lists have names', async ({page}) => {
    for (const [id, selector] of [
        ['form-combobox--api-preview', '[tuiDocAPIItem] input'],
        ['navigation-otus-experiment--playground', '[tuiDocAPIItem] input'],
        ['documentation-styles-control-typography--gallery', 'tui-data-list'],
    ] as const) {
        await page.goto(story(id));
        const controls = page.locator(selector);
        await expect(controls.first()).toBeAttached();
        for (const control of await controls.all()) {
            await expect.soft(control).toHaveAccessibleName(/\S/, {timeout: 150});
        }
    }
});

test('injection table can be scrolled with the keyboard', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto(story('foundations-injection--tokens'));
    const table = page.locator('.t-table-scroll');
    await table.press('ArrowRight');
    await expect.poll(() => table.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});

test('default badge contrast meets AA in both themes', async ({page}) => {
    for (const theme of ['light', 'dark']) {
        await page.goto(
            story('components-badges-badge--api-preview') + '&globals=theme:' + theme,
        );
        await page.addScriptTag({path: require.resolve('axe-core/axe.min.js')});
        const badge = page.locator('[tuiBadge]').first();
        const violations = await badge.evaluate(async (el) => {
            return (await axe.run(el, {runOnly: ['color-contrast']})).violations.map(
                (v) => v.id,
            );
        });
        expect(violations).toEqual([]);
    }
});

test('avatar initials do not issue a request for an image', async ({page}) => {
    const paths: string[] = [];
    page.on('request', (r) => paths.push(new URL(r.url()).pathname));
    await page.goto(story('components-avatar--api-preview'));
    await expect(page.locator('[tuiAvatar]').first()).toBeVisible();
    expect(paths).not.toContain('/MW');
});

test('gallery reacts to changes in motion preference', async ({page}) => {
    await page.route('**/*.mp4', () => {});
    await page.goto(story('components-carousel-media-gallery--mixed'));
    const video = page.locator('.t-active video');
    await expect(video).toHaveJSProperty('controls', false);
    await page.emulateMedia({reducedMotion: 'reduce'});
    await expect(video).toHaveJSProperty('controls', true);
    await page.emulateMedia({reducedMotion: 'no-preference'});
    await page.getByRole('button', {name: 'Лаунж-зона', exact: true}).click();
    await expect(page.getByRole('button', {name: /автовоспроизведение/})).toBeVisible();
});

test('registration rejects blank names and malformed phone and resets after success', async ({
    page,
}) => {
    await page.goto(story('univer-site-registration--dialog'));
    const open = page.getByRole('button', {name: 'Открыть регистрацию'});
    await open.click();
    const field = (name: string) => page.locator(`[formControlName="${name}"]`);
    for (const name of ['firstName', 'lastName', 'phone']) {
        await field(name).fill(name === 'phone' ? 'abc' : '   ');
        await expect.soft(field(name)).toHaveClass(/ng-invalid/, {timeout: 300});
    }
    await field('firstName').fill('Анна');
    await field('lastName').fill('Иванова');
    await field('phone').fill('+7 (900) 123-45-67');
    await field('email').fill('qa@example.org');
    await field('direction').click();
    await page.getByRole('option').first().click();
    await field('consent').check();
    await page.locator('button[type=submit]').click();
    await expect(page.getByText('Пример формы заполнен.')).toBeVisible();
    await page.keyboard.press('Escape');
    await open.click();
    await expect(field('firstName')).toHaveValue('');
});

test('form update strategy has an accessible name', async ({page}) => {
    await page.goto(story('form-select--api-preview'));
    await expect(
        page.locator('[automation-id="tui-demo-select__expand-update-on"]'),
    ).toHaveAccessibleName(/\S/);
});

test('country flag assets are served independently of the OTUS icon gallery', async ({
    request,
}) => {
    for (const code of ['fr', 'ae', 'us', 'ru']) {
        const response = await request.get(`/assets/taiga-ui/icons/flags/${code}.svg`);
        expect.soft(response.headers()['content-type']).toContain('image/svg+xml');
    }
});

test('promo pagination loads both arrow icons', async ({page}) => {
    const responses: number[] = [];
    page.on('response', (response) => {
        if (/\/arrow-(left|right).*\.svg$/.test(response.url())) {
            responses.push(response.status());
        }
    });
    await page.goto(story('layout-cards-promo--figma-banner'));
    await expect(page.getByRole('button', {name: 'Следующий баннер'})).toBeVisible();
    await expect.poll(() => responses.length).toBeGreaterThanOrEqual(2);
    expect(responses.every((status) => status === 200)).toBe(true);
});

test('avatar examples fit within the docs page', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 844});
    await page.goto('/iframe.html?viewMode=docs&id=components-avatar--docs');
    await expect(page.locator('tui-avatar-labeled').first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(1280);
});

test('wide navigation header scrolls within its docs preview', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 844});
    await page.goto('/iframe.html?viewMode=docs&id=navigation-navigation--docs');
    await expect(page.locator('#overview [tuiNavigationHeader]').first()).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(1280);
});

test('full-width navigation examples fit the canvas', async ({page}) => {
    await page.setViewportSize({width: 1280, height: 844});
    for (const example of [1, 2, 3, 4, 5]) {
        await page.goto(story(`navigation-navigation--example-${example}`));
        await expect(page.locator('header[tuiNavigationHeader]').first()).toBeVisible();
        expect
            .soft(await page.evaluate(() => document.documentElement.scrollWidth))
            .toBeLessThanOrEqual(1280);
    }
});
