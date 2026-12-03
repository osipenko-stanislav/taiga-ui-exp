import {expect, test} from '@playwright/test';

test('registration exposes the deadline and calendar action', async ({page}) => {
    await page.goto('/iframe.html?id=univer-site-registration--page&viewMode=story');

    await expect(page.getByText('До 15 августа 2025')).toBeVisible();
    await expect(page.getByRole('button', {name: 'Добавить в календарь'})).toBeVisible();
});
