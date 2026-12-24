import {execFileSync} from 'node:child_process';

import {expect, test} from '@playwright/test';

const story =
    '/iframe.html?id=documentation-styles-layout-otus-global-dimensions--tokens&viewMode=story';

const values = [
    0, 1, 1.5, 2, 4, 6, 8, 10, 12, 13, 14, 16, 18, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64,
    72, 80, 96, 112, 128, 144, 160, 192, 208, 224, 240, 256, 320, 384, 100000,
];

test('semantic dimensions preserve TUI aliases and scoped overrides', async ({page}) => {
    const aliases = {
        'radius-xs': 4,
        'radius-s': 8,
        'radius-m': 8,
        'radius-l': 8,
        'radius-xl': 24,
        'height-xs': 24,
        'height-s': 32,
        'height-m': 44,
        'height-l': 56,
        'padding-s': 8,
        'padding-m': 12,
        'padding-l': 12,
        'stroke-width': 1.5,
    };

    const css = execFileSync(
        process.execPath,
        [require.resolve('less/bin/lessc'), '-', '--include-path=node_modules'],
        {
            input: '@import "projects/styles/mixins/theme.less"; .scope { .taiga-ui-theme(); }',
            encoding: 'utf8',
        },
    );

    await page.setContent(
        `<style>${css}</style><div class="scope"><div id="consumer"></div></div>`,
    );
    const scope = page.locator('.scope');
    const consumer = page.locator('#consumer');
    const read = async (): Promise<string[][]> =>
        consumer.evaluate((element, names) => {
            const style = getComputedStyle(element);

            return names.map((name) =>
                ['otus', 'tui'].map((prefix) =>
                    style.getPropertyValue(`--${prefix}-${name}`).trim(),
                ),
            );
        }, Object.keys(aliases));

    expect(await read()).toEqual(
        Object.values(aliases).map((value) => [`${value / 16}rem`, `${value / 16}rem`]),
    );

    await scope.evaluate((element) => {
        element.style.setProperty('--otus-dimension-8', '2rem');
        element.style.setProperty('--otus-radius-l', '3rem');
        element.style.setProperty('--tui-height-l', '4rem');
        element.style.setProperty('--otus-stroke-width', '0.125rem');
    });
    const result = await read();
    const names = Object.keys(aliases);

    expect(result[names.indexOf('radius-m')]).toEqual(['2rem', '2rem']);
    expect(result[names.indexOf('padding-s')]).toEqual(['2rem', '2rem']);
    expect(result[names.indexOf('radius-l')]).toEqual(['3rem', '3rem']);
    expect(result[names.indexOf('height-l')]).toEqual(['3.5rem', '4rem']);
    expect(result[names.indexOf('stroke-width')]).toEqual(['0.125rem', '0.125rem']);
});

test('semantic typography preserves fonts, scale and scoped overrides', async ({
    page,
}) => {
    const css = execFileSync(
        process.execPath,
        [require.resolve('less/bin/lessc'), '-', '--include-path=node_modules'],
        {
            input: '@import "projects/styles/mixins/theme.less"; .scope { .taiga-ui-theme(); }',
            encoding: 'utf8',
        },
    );

    await page.setContent(`
        <style>${css}</style>
        <div class="scope" style="--t-font-offset: 3">
            <p id="body" style="font: var(--tui-typography-body-m)">Body</p>
            <p id="heading" style="font: var(--tui-typography-heading-h1)">Heading</p>
            <p id="ui" style="font: var(--tui-typography-ui-m)">UI</p>
        </div>
    `);
    const scope = page.locator('.scope');
    const body = page.locator('#body');
    const heading = page.locator('#heading');
    const ui = page.locator('#ui');

    await expect(body).toHaveCSS('font-size', '19px');
    await expect(heading).toHaveCSS('font-size', '53px');
    await expect(ui).toHaveCSS('font-size', '19px');
    await expect(body).toHaveCSS('line-height', '28.5px');
    await expect(ui).toHaveCSS('line-height', '23.75px');
    expect(
        await scope.evaluate((element) =>
            getComputedStyle(element)
                .getPropertyValue('--otus-typography-family-text')
                .trim(),
        ),
    ).toContain('Medeo');

    await scope.evaluate((element) => {
        element.style.setProperty('--tui-typography-family-text', 'serif');
        element.style.setProperty('--otus-typography-family-display', 'monospace');
        element.style.setProperty('--otus-typography-ui-m', '400 18px / 27px serif');
    });
    await expect(body).toHaveCSS('font-family', 'serif');
    await expect(heading).toHaveCSS('font-family', 'monospace');
    await expect(ui).toHaveCSS('font-size', '18px');
    await expect(ui).toHaveCSS('line-height', '27px');
});

for (const mode of ['otus-core', 'otus-brand']) {
    test(`dimension primitives match Figma and ship in the ${mode} theme`, async ({
        page,
    }) => {
        await page.goto(
            `${story}&globals=motion:${mode === 'otus-brand' ? 'expressive' : 'medium'}`,
        );
        await expect(page.locator('otus-dimensions tbody tr')).toHaveCount(values.length);
        const actual = await page.locator('tui-root').evaluate((root, pixels) => {
            const styles = getComputedStyle(root);

            return pixels.map((value) => {
                const suffix =
                    value === 100000 ? 'infinite' : String(value).replace('.', '-');

                return styles.getPropertyValue(`--otus-dimension-${suffix}`).trim();
            });
        }, values);

        expect(actual).toEqual(values.map((value) => `${value / 16}rem`));
        await expect(
            page.locator('[data-token="--otus-dimension-1-5"] .t-sample'),
        ).toHaveCSS('width', '1.5px');
        await expect(
            page.locator('[data-token="--otus-dimension-14"] .t-sample'),
        ).toHaveCSS('width', '14px');
    });
}

test('dimension catalog supports search and contains wide samples on mobile', async ({
    page,
}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto(story);
    await expect(page.locator('otus-dimensions tbody tr')).toHaveCount(values.length);
    expect(
        await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
    ).toBe(true);
    await page.getByRole('searchbox').fill('--otus-dimension-infinite');
    await expect(page.locator('otus-dimensions tbody tr')).toHaveCount(1);
    await expect(page.locator('otus-dimensions tbody')).toContainText('100000');
    await page.getByRole('searchbox').fill('unknown-token');
    await expect(page.locator('otus-dimensions tbody')).toContainText(
        'Ничего не найдено',
    );
});

test('Taiga sizes and radii gallery keeps OTUS primitives in their separate section', async ({
    page,
}) => {
    await page.goto('/iframe.html?id=foundations-dimensions--tokens&viewMode=story');
    await expect(page.locator('[data-token="--tui-radius-m"]')).toBeVisible();
    await expect(page.locator('[data-token^="--otus-dimension-"]')).toHaveCount(0);
});

for (const mode of ['otus-core', 'otus-brand']) {
    test(`Taiga dimension aliases follow OTUS primitives in ${mode}`, async ({page}) => {
        const aliases = {
            '--tui-radius-xs': 4,
            '--tui-radius-s': 8,
            '--tui-radius-m': 8,
            '--tui-radius-l': 8,
            '--tui-radius-xl': 24,
            '--tui-height-xs': 24,
            '--tui-height-s': 32,
            '--tui-height-m': 44,
            '--tui-height-l': 56,
            '--tui-padding-s': 8,
            '--tui-padding-m': 12,
            '--tui-padding-l': 12,
            '--tui-stroke-width': 1.5,
        };

        await page.goto(
            `/iframe.html?id=documentation-styles-control-typography--gallery&viewMode=story&globals=motion:${mode === 'otus-brand' ? 'expressive' : 'medium'}`,
        );
        const button = page.locator('button[tuiButton][data-size="m"]').first();

        await expect(button).toHaveCSS('height', '44px');
        const root = page.locator('tui-root');
        const readAliases = async (): Promise<string[]> =>
            root.evaluate((element, names) => {
                const styles = getComputedStyle(element);

                return names.map((name) => styles.getPropertyValue(name).trim());
            }, Object.keys(aliases));

        expect(await readAliases()).toEqual(
            Object.values(aliases).map((px) => `${px / 16}rem`),
        );
        await page.addStyleTag({
            content: `:root, tui-root {${Object.values(aliases)
                .map(
                    (px) =>
                        `--otus-dimension-${String(px).replace('.', '-')}: ${(px + 16) / 16}rem;`,
                )
                .join('')}}`,
        });
        expect(await readAliases()).toEqual(
            Object.values(aliases).map((px) => `${(px + 16) / 16}rem`),
        );
        await expect(button).toHaveCSS('height', '60px');
    });
}
