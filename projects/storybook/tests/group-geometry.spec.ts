import {expect, test} from '@playwright/test';

for (const direction of ['otus-core', 'otus-brand']) {
    test(`collapsed group keeps its outline on hover in ${direction}`, async ({page}) => {
        await page.goto(
            `/iframe.html?id=layout-group--example-2&viewMode=story&globals=motion:${direction === 'otus-brand' ? 'expressive' : 'medium'}`,
        );
        const buttons = page.locator('[tuiGroup] > button');

        await expect(buttons).toHaveCount(3);

        for (const button of await buttons.all()) {
            await button.hover();
            const backdrop = button.locator(':scope > .t-motion-backdrop');

            await button.evaluate(async (element) => {
                await Promise.all(
                    element
                        .getAnimations({subtree: true})
                        .map(async (animation) => animation.finished),
                );
            });

            await expect(backdrop).toHaveCSS('top', '0px');
            await expect(backdrop).toHaveCSS('right', '0px');
            await expect(backdrop).toHaveCSS('bottom', '0px');
            await expect(backdrop).toHaveCSS('left', '0px');
            await expect(button).toHaveCSS('height', '56px');
        }
    });
}

test('overflow button keeps the joined outline on hover', async ({page}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto('/iframe.html?id=components-itemswithmore--example-2&viewMode=story');
    const button = page.getByRole('button', {name: /More/});

    await expect(button).toBeVisible();
    await button.hover();
    await button.evaluate(async (element) => {
        await Promise.all(
            element
                .getAnimations({subtree: true})
                .map(async (animation) => animation.finished),
        );
    });
    await expect(button.locator(':scope > .t-motion-backdrop')).toHaveCSS('top', '0px');
});

test('required item and more indicator fit without horizontal overflow', async ({
    page,
}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto('/iframe.html?id=components-itemswithmore--example-1&viewMode=story');
    const items = page.locator('tui-items-with-more');

    await expect(items.getByText('Graham Chapman')).toBeVisible();
    await expect(items.getByText(/and \d+ more/)).toBeVisible();
    await expect
        .poll(async () =>
            items.evaluate((element) => element.scrollWidth <= element.clientWidth),
        )
        .toBe(true);
});
