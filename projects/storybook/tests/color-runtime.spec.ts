import {expect, test} from '@playwright/test';

import {OTUS_COLOR_MAPPING} from '../src/generated/catalog';

for (const theme of ['light', 'dark'] as const) {
    test(`library aliases follow school and direction modes in ${theme}`, async ({
        page,
    }) => {
        for (const school of OTUS_COLOR_MAPPING.schoolAssignments) {
            for (const direction of ['otus-core', 'otus-brand']) {
                await page.goto(
                    `/iframe.html?id=components-button--playground&args=appearance:accent&viewMode=story&globals=theme:${theme};brand:${school.id};motion:${direction === 'otus-brand' ? 'expressive' : 'medium'}`,
                );
                const button = page
                    .locator('button[tuiButton][data-appearance="accent"]')
                    .first();

                const background = OTUS_COLOR_MAPPING.mappings.find(
                    (row) => row.tui === '--tui-background-accent-2',
                )!.variants[theme].schools[school.id];

                const value = await button.evaluate((element) =>
                    getComputedStyle(element)
                        .getPropertyValue('--tui-background-accent-2')
                        .trim(),
                );

                expect(value).toBe(background.value.toLowerCase());
                const foreground = OTUS_COLOR_MAPPING.mappings.find(
                    (row) => row.tui === '--tui-text-primary-on-accent-2',
                )!.variants[theme].schools[school.id].value;

                await expect(button).toHaveCSS(
                    'color',
                    `rgb(${foreground
                        .slice(1)
                        .match(/../g)!
                        .map((channel) => Number.parseInt(channel, 16))
                        .join(', ')})`,
                );
            }
        }
    });
}

for (const appearance of ['accent', 'primary']) {
    test(`theme changes repaint the existing ${appearance} button`, async ({page}) => {
        await page.goto(
            `/iframe.html?id=components-button--playground&args=appearance:${appearance}&viewMode=story&globals=brand:otus-university;theme:light;motion:medium`,
        );
        const root = page.locator('tui-root');
        const button = page
            .locator(`button[tuiButton][data-appearance="${appearance}"]`)
            .first();
        const original = await button.elementHandle();

        await root.evaluate((el) => el.setAttribute('data-brand', 'otus-design'));
        if (appearance === 'accent') {
            await expect(button.locator('.t-motion-backdrop')).toHaveCSS(
                'background-color',
                'rgb(217, 184, 254)',
            );
        }
        await root.evaluate((el) => el.setAttribute('tuiTheme', 'dark'));
        if (appearance === 'primary') {
            await expect(button.locator('.t-motion-backdrop')).toHaveCSS(
                'background-color',
                'rgb(246, 246, 246)',
            );
        }
        expect(await button.evaluate((el, previous) => el === previous, original)).toBe(
            true,
        );
    });
}

test('portalled dialog inherits school aliases from the same root', async ({page}) => {
    await page.goto(
        '/iframe.html?id=components-modals-dialog-routable--example-1&viewMode=story&globals=theme:dark;brand:otus-design',
    );
    await page.getByRole('button', {name: 'Open dialog', exact: true}).click();
    const dialog = page.locator('tui-dialog');

    await expect(dialog).toBeVisible();
    expect(
        await dialog.evaluate((element) =>
            getComputedStyle(element)
                .getPropertyValue('--tui-background-accent-2')
                .trim(),
        ),
    ).toBe('#d9b8fe');
    await page
        .locator('tui-root')
        .evaluate((element) => element.setAttribute('data-brand', 'otus-tech'));
    expect(
        await dialog.evaluate((element) =>
            getComputedStyle(element)
                .getPropertyValue('--tui-background-accent-2')
                .trim(),
        ),
    ).toBe('#8dedf9');
});

test('dropdown theme boundaries keep the inherited school mapping', async ({page}) => {
    await page.goto(
        '/iframe.html?id=components-dropdown-dropdown--example-1&viewMode=story&globals=brand:otus-design;theme:dark',
    );
    await page.locator('button[tuiButton]').first().click();
    const dropdown = page.locator('tui-dropdown').first();

    await expect(dropdown).toBeVisible();
    expect(
        await dropdown.evaluate((element) =>
            getComputedStyle(element)
                .getPropertyValue('--tui-background-accent-2')
                .trim(),
        ),
    ).toBe('#d9b8fe');
    await page
        .locator('tui-root')
        .evaluate((element) => element.setAttribute('data-brand', 'otus-tech'));
    expect(
        await dropdown.evaluate((element) =>
            getComputedStyle(element)
                .getPropertyValue('--tui-background-accent-2')
                .trim(),
        ),
    ).toBe('#8dedf9');
});
