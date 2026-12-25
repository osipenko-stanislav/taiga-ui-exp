import {expect, test} from '@playwright/test';

test('Docs combines the live primary story, controls and meaningful variation groups', async ({
    page,
    context,
}) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/?path=/docs/components-button--docs');
    const docs = page.frameLocator('#storybook-preview-iframe');
    await expect(docs.locator('.t-otus-docs-page h1')).toHaveText('Button');
    await expect(docs.locator('.t-otus-docs-page h1')).toHaveCount(1);
    const primary = docs.locator('#overview .t-otus-docs-page__story');
    await expect(primary.locator('button[tuiButton]')).toHaveText('Continue');
    expect((await primary.boundingBox())!.height).toBeLessThan(250);
    await expect(docs.locator('#api')).toContainText('label');
    await expect(docs.locator('#api')).toContainText('appearance');
    await expect(docs.locator('#group-0 article')).toHaveCount(2);
    await expect(docs.locator('#group-1 article')).toHaveCount(5);
    await expect(docs.locator('#group-0 #overview')).toHaveCount(0);
    await expect(docs.locator('.t-otus-docs-page__tokens tbody tr')).toHaveCount(6);
    await expect(docs.locator('.t-otus-docs-page__status')).toHaveText('Stable');
    await expect(
        docs.getByRole('link', {name: 'Исходники', exact: true}),
    ).toHaveAttribute('href', /github/);
    await docs.getByRole('button', {name: 'Копировать ссылку на страницу'}).click();
    await expect(docs.locator('.t-otus-docs-page__copy-status')).toHaveText(
        'Ссылка скопирована',
    );
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
        '?path=%2Fdocs%2Fcomponents-button--docs',
    );
    await expect(
        docs.getByRole('navigation', {name: 'На этой странице'}),
    ).toBeVisible();
    await expect(docs.getByRole('navigation', {name: 'На этой странице'})).toHaveCount(1);
    await expect(docs.getByRole('navigation', {name: 'Смотрите также'})).toBeVisible();
    expect(errors.filter((error) => error !== 'The user aborted a request.')).toEqual([]);
});

test('mobile dark Docs starts with the title without page overflow', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto(
        '/iframe.html?viewMode=docs&id=components-button--docs&globals=theme:dark',
    );
    await expect(page.locator('.t-otus-docs-page')).toHaveAttribute('tuiTheme', 'dark');
    await expect(page.getByRole('heading', {name: 'Button', level: 1})).toBeVisible();
    await expect(
        page.getByRole('navigation', {name: 'На этой странице'}),
    ).toHaveCount(1);
    expect(
        await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
    ).toBe(true);
});

test('overview pages omit the table of contents and retain related links', async ({
    page,
}) => {
    for (const [id, title] of [
        ['начало-работы--all', 'Начало работы'],
        ['обзор-системы--all', 'Обзор системы'],
    ] as const) {
        await page.goto(`/iframe.html?viewMode=story&id=${encodeURIComponent(id)}`);
        const shell = page.locator('otus-page-shell');

        await expect(shell.getByRole('heading', {name: title, level: 1})).toBeVisible();
        await expect(shell.getByText('На этой странице', {exact: true})).toHaveCount(0);
        await expect(
            shell.getByRole('navigation', {name: 'Смотрите также'}),
        ).toBeVisible();
    }
});

test('legacy generated Button Docs route redirects to the canonical OTUS page', async ({
    page,
}) => {
    await page.goto('/?path=/docs/components-buttons-button--docs');
    await expect
        .poll(() => new URL(page.url()).searchParams.get('path'))
        .toBe('/docs/components-button--docs');
    await expect(
        page.frameLocator('#storybook-preview-iframe').locator('.t-otus-docs-page h1'),
    ).toHaveText('Button');
});
