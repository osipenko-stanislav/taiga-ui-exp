import {execFileSync} from 'node:child_process';

import {expect, test} from '@playwright/test';

test('the installed OTUS theme maps official Taiga controls only inside its root', async ({
    page,
}) => {
    const css = execFileSync(
        process.execPath,
        [require.resolve('less/bin/lessc'), '-', '--include-path=node_modules'],
        {
            input: `
                @import "dist/otus-ui/styles/otus-ui.less";
                [data-tui-version] {
                    @import "@taiga-ui/styles/components/appearance.less";
                    @import "@taiga-ui/styles/components/badge.less";
                    @import "@taiga-ui/styles/components/button.less";
                    @import "@taiga-ui/styles/components/checkbox.less";
                    @import "@taiga-ui/styles/components/chip.less";
                    @import "@taiga-ui/styles/components/card-large.less";
                }
            `,
            encoding: 'utf8',
        },
    );
    const controls = `
        <button data-tui-version tuiButton tuiAppearance data-appearance="primary" data-size="m">OK</button>
        <input data-tui-version type="checkbox" tuiAppearance data-appearance="secondary" tuiCheckbox data-size="m">
        <span data-tui-version tuiChip data-size="s">Chip</span>
        <strong data-tui-version tuiBadge tuiAppearance data-appearance="">Badge</strong>
        <article data-tui-version tuiCardLarge data-space="normal">Card</article>
    `;

    await page.setContent(`<style>${css}</style><main data-tui-version>
        <section id="plain" tuiTheme="light">${controls}</section>
        <section id="otus" data-design-system="otus" tuiTheme="light">${controls}</section>
    </main>`);

    const plain = page.locator('#plain');
    const otus = page.locator('#otus');

    await expect(plain.locator('button')).toHaveCSS('font-family', /Manrope/);
    await expect(plain.locator('button')).toHaveCSS('border-radius', '10px');
    await expect(otus.locator('button')).toHaveCSS('font-family', /Medeo/);
    await expect(otus.locator('button')).toHaveCSS('font-weight', '500');
    await expect(otus.locator('button')).toHaveCSS('border-radius', '8px');
    await expect(otus.locator('button')).toHaveCSS('padding-inline-start', '12px');
    await expect(otus.locator('input')).toHaveCSS('border-radius', '4px');
    await expect(otus.locator('article')).toHaveCSS('border-radius', '8px');
    await expect(otus.locator('span')).toHaveCSS('border-radius', '96px');

    const neutral = await otus.evaluate((el) => {
        const sample = document.createElement('span');

        sample.style.background = 'var(--otus-background-neutral-2)';
        el.append(sample);
        const color = getComputedStyle(sample).backgroundColor;

        sample.remove();

        return color;
    });

    await expect(otus.locator('strong')).toHaveCSS('background-color', neutral);
    await expect(plain.locator('strong')).toHaveCSS(
        'background-color',
        'rgb(149, 149, 149)',
    );

    const accent = await plain.evaluate((el) =>
        getComputedStyle(el).getPropertyValue('--otus-background-accent-2'),
    );

    expect(accent).toBe('');
});
