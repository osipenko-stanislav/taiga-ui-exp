import {expect, test} from '@playwright/test';

test('Univer banner switches slides with pagination and arrows', async ({page}) => {
    await page.goto('/iframe.html?id=layout-cards-promo--figma-banner&viewMode=story');

    const heading = page.locator('.figma-banner-card h3');
    await expect(heading).toHaveText('Конкурс грантов открыт');
    await page.getByRole('button', {name: 'Следующий баннер'}).click();
    await expect(heading).toHaveText('Образовательные программы');
    await expect(
        page.locator('.figma-banner-dots button[aria-current="true"]'),
    ).toHaveCount(1);
});

test('Univer news filters keep the section usable on mobile', async ({page}) => {
    await page.setViewportSize({width: 390, height: 900});
    await page.goto('/iframe.html?id=univer-site-sections--news&viewMode=story');

    await page.getByRole('button', {name: 'Исследования', exact: true}).click();
    await expect(page.locator('.news-row')).toHaveCount(1);
    await expect(page.locator('.news-section')).toBeVisible();
});
