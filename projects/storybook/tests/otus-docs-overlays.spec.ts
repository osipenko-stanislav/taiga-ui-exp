import {expect, test} from '@playwright/test';

test('Docs keeps Select and Dropdown overlays interactive and inside the viewport', async ({
    page,
}) => {
    for (const id of [
        'form-select--docs',
        'components-dropdown-dropdownselection--docs',
    ]) {
        await page.goto(`/?path=/docs/${id}`);
        const docs = page.frameLocator('#storybook-preview-iframe');
        if (id === 'components-dropdown-dropdownselection--docs') {
            const message = docs.locator('textarea[tuiTextarea]').first();

            await message.fill('');
            await message.pressSequentially('@');
        } else {
            await docs.getByRole('combobox').first().click();
        }

        await expect(
            docs.locator('[role="listbox"]:visible, [role="option"]:visible').first(),
        ).toBeVisible();
        expect(
            await page.evaluate(
                () => document.documentElement.scrollWidth <= window.innerWidth,
            ),
        ).toBe(true);
        await page.keyboard.press('Escape');
    }
});

test('Docs keeps Tooltip and Dialog overlays visible without clipping', async ({
    page,
}) => {
    await page.goto('/?path=/docs/components-hint-tooltip--docs');
    const tooltipDocs = page.frameLocator('#storybook-preview-iframe');
    const tooltipTarget = tooltipDocs
        .locator('[tuitooltip]')
        .filter({hasText: ''})
        .nth(1);
    await tooltipTarget.hover();
    await expect(tooltipDocs.getByRole('tooltip')).toBeVisible();

    await page.goto('/?path=/docs/components-modals-dialog--docs');
    const dialogDocs = page.frameLocator('#storybook-preview-iframe');
    await dialogDocs
        .getByRole('button', {name: /Show dialog/})
        .first()
        .click();
    const dialog = dialogDocs.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const box = await dialog.boundingBox();
    expect(box).toBeTruthy();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.y).toBeGreaterThanOrEqual(0);
});

test('Docs preserves wide Table content without a page-level overflow', async ({
    page,
}) => {
    await page.goto('/?path=/docs/components-table-table--docs');
    const docs = page.frameLocator('#storybook-preview-iframe');
    await expect(docs.locator('table:visible').first()).toBeVisible();
    expect(
        await page.evaluate(
            () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
    ).toBe(true);
});
