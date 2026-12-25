import {expect, test} from '@playwright/test';

test('Docs combines the live primary story, controls and meaningful variation groups', async ({
    page,
    context,
}) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/?path=/docs/components-button--docs&globals=motion:expressive');
    const docs = page.frameLocator('#storybook-preview-iframe');
    await expect(docs.locator('.t-otus-docs-page h1')).toHaveText('Button');
    await expect(docs.locator('.t-otus-docs-page h1')).toHaveCount(1);
    const primary = docs.locator('#overview .t-otus-docs-page__story');
    await expect(primary.getByRole('button', {name: 'Скопировать код'})).toBeVisible();
    await primary.getByRole('button', {name: 'Скопировать код'}).click();
    await expect(primary.getByRole('button', {name: 'Скопировано'})).toBeVisible();
    await primary.getByRole('button', {name: 'Показать код'}).click();
    await expect(primary.locator('pre')).toBeVisible();
    await primary.getByRole('button', {name: 'Скрыть код'}).click();
    await expect(primary.locator('pre')).toBeHidden();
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
    await expect(docs.getByRole('navigation', {name: 'На этой странице'})).toBeVisible();
    await expect(docs.getByRole('navigation', {name: 'На этой странице'})).toHaveCount(1);
    await expect(docs.getByRole('navigation', {name: 'Смотрите также'})).toBeVisible();
    const toc = docs.getByRole('navigation', {name: 'На этой странице'});
    await toc.locator('a[href$="#group-0"]').click();
    await expect(docs.locator('#group-0 h2')).toBeInViewport();
    await toc.getByRole('link', {name: 'API компонента'}).click();
    await expect(toc.locator('a.is-active')).toHaveText('API компонента');
    await expect(docs.locator('#api table')).toBeInViewport();
    await expect(page).toHaveURL(/path=\/docs\/components-button--docs/);
    expect(errors.filter((error) => error !== 'The user aborted a request.')).toEqual([]);
});

test('mobile dark Docs starts with the title without page overflow', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto(
        '/iframe.html?viewMode=docs&id=components-button--docs&globals=theme:dark',
    );
    await expect(page.locator('.t-otus-docs-page')).toHaveAttribute('tuiTheme', 'dark');
    await expect(page.getByRole('heading', {name: 'Button', level: 1})).toBeVisible();
    await expect(page.getByRole('navigation', {name: 'На этой странице'})).toHaveCount(1);
    const rows = page.locator('#api tbody tr');
    await expect(rows).toHaveCount(10);
    expect(
        await rows.evaluateAll((items) =>
            items.every(
                (row) =>
                    row.children.length === 4 &&
                    Array.from(row.children).every(
                        (cell) =>
                            cell.textContent?.trim() &&
                            cell.clientWidth >= cell.scrollWidth &&
                            cell.getBoundingClientRect().right <= window.innerWidth,
                    ),
            ),
        ),
    ).toBe(true);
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

test('Button Playground offers ten icons and an empty option on each side', async ({
    page,
}) => {
    await page.goto('/?path=/story/components-button--playground');

    for (const name of ['iconStart', 'iconEnd']) {
        const select = page.getByRole('row').filter({hasText: name}).locator('select');

        await expect(select.locator('option')).toHaveCount(12);
        await select.selectOption({label: 'Сердце'});
        await select.selectOption({label: 'Без иконки'});
    }
});

test('generated API previews expose settings in Storybook Controls', async ({page}) => {
    await page.goto('/?path=/story/components-accordion--api-preview');
    const canvas = page.frameLocator('#storybook-preview-iframe');

    await expect(canvas.locator('tui-accordion')).toBeVisible();
    await expect(canvas.locator('input, select, textarea')).toHaveCount(0);
    await expect(page.locator('#set-closeOthers')).toBeVisible();
    await expect(page.locator('#set-open')).toBeVisible();
});

test('Button Docs separates examples and tracks sections in the wiki navigation', async ({
    page,
}) => {
    await page.setViewportSize({width: 1440, height: 900});
    await page.goto('/iframe.html?viewMode=docs&id=components-button--docs');
    const story = page.locator('#group-0 article .t-otus-docs-page__story').first();
    await expect(story).toBeVisible();
    expect(
        await story.evaluate((element) => getComputedStyle(element).backgroundColor),
    ).not.toBe('rgba(0, 0, 0, 0)');
    const toc = page.getByRole('navigation', {name: 'На этой странице'});
    await expect(toc.locator(':scope > ul > li')).toHaveCount(10);
    await expect(toc).toHaveCSS('position', 'static');
    expect((await toc.boundingBox())!.y).toBeLessThan(
        (await page.locator('#overview').boundingBox())!.y,
    );
    const active = toc.locator('a.is-active[aria-current="location"]');
    await expect(active).toHaveAttribute('href', /#overview$/);
    for (const href of ['#guide-1', '#group-1', '#api']) {
        await page.locator(href).evaluate((element) => element.scrollIntoView());
        await expect(active).toHaveAttribute('href', new RegExp(href + '$'));
    }
    for (const href of ['#references', '#related']) {
        await toc.locator(`a[href$="${href}"]`).click();
        await expect(active).toHaveAttribute('href', new RegExp(href + '$'));
    }
    await expect(page.locator('article > h3 + p')).toHaveCount(7);
    await expect(page.locator('#api thead th')).toHaveText([
        'Свойство',
        'Тип',
        'По умолчанию',
        'Описание',
    ]);
    await expect(page.locator('#api tbody tr')).toHaveCount(10);
    await expect(page.locator('#api tr').filter({hasText: 'loading'})).toContainText(
        /загруз/i,
    );
    await expect(page.locator('#api input, #api select, #api button')).toHaveCount(0);
    await expect(page.locator('header a').filter({hasText: 'Доступность'})).toBeVisible();
    await expect(page.locator('#references a')).toHaveCount(3);
});

test('Generated Docs keep property tables out of live examples', async ({page}) => {
    await page.goto('/iframe.html?viewMode=docs&id=components-accordion--docs');
    await expect(page.locator('#overview tui-accordion')).toBeVisible();
    await expect(page.locator('#overview table:visible')).toHaveCount(0, {timeout: 1000});
    await expect(page.locator('[id^="guide-"] h2:empty')).toHaveCount(0);
    await expect(page.locator('#api table').first()).toBeVisible();
});

test('Button source and clipboard keep the story label independent of the heading', async ({
    page,
    context,
}) => {
    await context.grantPermissions(['clipboard-write', 'clipboard-read']);
    await page.goto('/iframe.html?viewMode=docs&id=components-button--docs');
    const card = page.locator('#components-button--disabled');
    await expect(card.locator('h3')).toHaveText('Недоступна');
    await card.getByRole('button', {name: 'Показать код'}).click();
    const expected = '<button tuiButton type="button" disabled>Continue</button>';
    await expect(card.locator('pre')).toHaveText(expected);
    await card.getByRole('button', {name: 'Скопировать код'}).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(expected);
});

for (const [id, story, snippet, property] of [
    ['components-accordion', 'example-1', '<tui-accordion>', 'closeOthers'],
    ['components-compass', 'example-2', '<tui-compass [degrees]="degrees" />', 'degrees'],
    ['components-checkbox', 'disabled', '<storybook-checkbox', 'checked'],
    ['components-textfield', 'filled', 'value="Angular"', 'placeholder'],
    ['univer-site-registration', 'dialog', '[inDialog]="true"', 'inDialog'],
    ['univer-site-sections', 'faq-expanded', '[openQuestions]="true"', 'section'],
    ['navigation-otus-experiment', 'employee', 'zone="employee"', 'zone'],
    ['navigation-tabs-otus-experimental', '', '<otus-tabs-story', 'appearance'],
] as const) {
    test(`Wiki, example source and API belong to ${id}`, async ({page}) => {
        await page.goto(`/iframe.html?viewMode=docs&id=${id}--docs`);
        const toc = page.getByRole('navigation', {name: 'На этой странице'});
        await expect(toc).toHaveCSS('position', 'static');
        await expect(page.locator('#guide-0 p')).toContainText(/\p{Script=Cyrillic}/u);
        const card = page.locator(story ? `#${id}--${story}` : '#overview');
        if (story) {
            await expect(card.locator(':scope > h3 + p')).toContainText(
                /\p{Script=Cyrillic}/u,
            );
        }
        await card.getByRole('button', {name: 'Показать код'}).click();
        await expect(card.locator('.t-otus-docs-page__source pre')).toContainText(
            snippet,
        );
        if (!['components-accordion', 'components-compass'].includes(id)) {
            await expect(card.locator('.t-otus-docs-page__source pre')).toContainText(
                '@Component(',
            );
            await expect(card.locator('.t-otus-docs-page__source pre')).not.toContainText(
                '__decorate',
            );
        }
        await toc.getByRole('link', {name: 'API компонента'}).click();
        const api = page.getByRole('table', {name: 'API компонента'});
        await expect(api).toBeInViewport();
        await expect(
            api.getByRole('rowheader', {name: property, exact: true}),
        ).toBeVisible();
        await expect(api.locator('input, select, button')).toHaveCount(0);
        await expect(
            page.locator('.t-otus-docs-page__story table[tuiDocAPI]:visible'),
        ).toHaveCount(0);
    });
}
