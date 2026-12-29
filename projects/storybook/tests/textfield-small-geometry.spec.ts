import {expect, test} from '@playwright/test';

test('small field keeps an accessible label without overlapping its value', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=components-textfield--playground&viewMode=story&args=size:s',
    );
    const field = page.locator('tui-textfield');
    const input = field.locator('input[tuiInput]');
    const label = field.locator('label[tuiLabel]');

    await expect(input).not.toHaveAttribute('aria-label');
    await expect(field).toHaveAttribute('data-size', 's');
    await expect(field).toHaveCSS('height', '32px');
    await expect(input).toHaveAccessibleName('Technology');
    await input.focus();
    await expect(label).toHaveCSS('opacity', '0');
    await input.fill('Angular');
    await input.blur();
    await expect(label).toHaveCSS('opacity', '0');
    await expect(field).toHaveCSS('height', '32px');
    await expect(input).toHaveAccessibleName('Technology');
    await input.fill('');
    await input.blur();
    await expect(label).toHaveCSS('opacity', '1');
});

test('small empty multi field keeps its label visible until focus', async ({page}) => {
    await page.goto('/iframe.html?id=form-inputs-inputchip--example-1&viewMode=story');
    const field = page.locator('tui-textfield').first();
    const label = field.locator('label[tuiLabel]');

    await expect(field).toBeVisible();
    await field.evaluate((element) => {
        element.setAttribute('data-size', 's');
    });
    await expect(label).toHaveCSS('opacity', '0');
    await field.getByRole('button', {name: /^(Clear|Очистить)$/}).click();
    await field.locator('input[tuiInputChip]').blur();
    await expect(field).toHaveClass(/_empty/);
    await expect(label).toHaveCSS('opacity', '1');
});
