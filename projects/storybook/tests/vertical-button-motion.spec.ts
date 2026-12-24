import {expect, test} from '@playwright/test';

for (const mode of ['otus-core', 'otus-brand']) {
    test(`button backdrops cover the whole button in ${mode}`, async ({page}) => {
        await page.goto(
            `/iframe.html?id=components-button--with-icons&viewMode=story&globals=motion:${mode === 'otus-brand' ? 'expressive' : 'medium'}`,
        );
        const buttons = page.locator('button[tuiButton]');

        await expect(buttons).toHaveCount(1);
        await page.evaluate(async () => document.fonts.ready);

        for (const button of await buttons.all()) {
            const bounds = await button.evaluate((element) => ({
                button: element.getBoundingClientRect().toJSON(),
                backdrop: element
                    .querySelector('.t-motion-backdrop')!
                    .getBoundingClientRect()
                    .toJSON(),
            }));

            expect(bounds.backdrop.height).toBeCloseTo(bounds.button.height, 1);
            expect(bounds.backdrop.width).toBeCloseTo(bounds.button.width, 1);
            await button.hover();
            await expect(button.locator('.t-motion-backdrop')).toHaveCSS('top', '2px');
            const hovered = await button.evaluate((element) => ({
                button: element.getBoundingClientRect().height,
                backdrop: element
                    .querySelector('.t-motion-backdrop')!
                    .getBoundingClientRect().height,
            }));

            expect(hovered.backdrop).toBeCloseTo(hovered.button - 4, 1);
            await page.mouse.move(0, 0);
        }
    });
}
