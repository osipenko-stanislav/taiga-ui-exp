import {expect, test} from '@playwright/test';

test('Motion resolves the application, nearest scope, button and system preference', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=directives-motion--playground&viewMode=story&globals=motion:minimal&args=region:inherit;nested:medium;button:expressive',
    );
    const buttons = page.locator('button[tuiButton]');
    const surfaces = buttons.locator('.t-motion-backdrop');

    await expect(buttons).toHaveCount(3);
    await expect(surfaces).toHaveCount(3);
    await buttons.first().hover();
    await expect(surfaces.first()).toHaveCSS('top', '0px');
    await buttons.nth(1).hover();
    await expect(surfaces.nth(1)).toHaveCSS('top', '2px');
    await expect(buttons.nth(1).locator('.t-motion-letter')).toHaveCount(0);
    await expect(buttons.last().locator('.t-motion-letter')).toHaveCount(6);

    await page.emulateMedia({reducedMotion: 'reduce'});
    await expect(surfaces).toHaveCount(0);
    await expect(buttons.last()).toHaveAccessibleName('Отмена');
    await page.emulateMedia({reducedMotion: 'no-preference'});
    await expect(surfaces).toHaveCount(3);
});

test('Controls update nested settings, local none and the displayed template', async ({
    page,
}) => {
    await page.goto('/?path=/story/directives-motion--playground');
    const preview = page.frameLocator('#storybook-preview-iframe');
    const buttons = preview.locator('button[tuiButton]');
    const code = preview.locator('otus-motion-example pre');

    await expect(buttons.last().locator('.t-motion-backdrop')).toHaveCount(0);
    await page.locator('#control-nested').selectOption({label: 'None'});
    await expect(buttons.locator('.t-motion-backdrop')).toHaveCount(1);
    await expect(code).toContainText('<section otusMotion="none">');
    await page.locator('#control-button').selectOption({label: 'expressive'});
    await expect(buttons.last().locator('.t-motion-letter')).toHaveCount(6);
    await expect(code).toContainText('<button tuiButton otusMotion="expressive">Отмена');
    await page.locator('#control-nested').selectOption({label: 'Наследовать'});
    await expect(buttons.nth(1).locator('.t-motion-letter')).toHaveCount(10);
    await page.locator('#control-region').selectOption({label: 'minimal'});
    await expect(buttons.nth(1).locator('.t-motion-letter')).toHaveCount(0);
    await expect(buttons.last().locator('.t-motion-letter')).toHaveCount(6);
});

test('Motion Docs show public setup and leave unsupported controls usable', async ({
    page,
}) => {
    await page.goto('/iframe.html?id=directives-motion--docs&viewMode=docs');
    await expect(page.getByRole('heading', {name: 'API директивы'})).toBeVisible();

    const checkbox = page.getByRole('checkbox');

    await checkbox.check();
    await expect(checkbox).toBeChecked();
    await expect(checkbox).not.toHaveClass(/t-motion-button/);
    await page
        .locator('[id="directives-motion--global"]')
        .getByText('Показать код')
        .click();
    await expect(page.locator('[id="directives-motion--global"] pre')).toContainText(
        'provideOtusMotion',
    );
});

test('a local setting can enable Motion under None without affecting a plain template', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=directives-motion--region&viewMode=story&globals=motion:none',
    );
    const button = page.getByRole('button', {name: 'Продолжить', exact: true});

    await button.hover();
    await expect(button.locator('.t-motion-backdrop')).toHaveCSS('top', '2px');
    await expect(button.locator('.t-motion-letter')).toHaveCount(10);
    await expect(button.locator('.t-motion-letter').first()).not.toHaveCSS(
        'transition-duration',
        '0s',
    );

    await page.goto(
        '/iframe.html?id=components-button--without-motion&viewMode=story&globals=motion:expressive',
    );
    const plain = page.getByRole('button', {name: 'Continue', exact: true});

    await plain.hover();
    await expect(plain.locator('.t-motion-backdrop, .t-motion-label')).toHaveCount(0);
});

test('Press keeps a native button stable through interruptions and reduced motion', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=foundations-motion-primitives--press&viewMode=story&args=amount:4',
    );
    const button = page.getByRole('button', {name: 'Продолжить', exact: true});
    const surface = button.locator('.t-motion-backdrop');

    await expect(surface).toBeVisible();
    const box = await button.boundingBox();
    await button.hover();
    await page.mouse.move(0, 0);
    await button.hover();
    await expect(surface).toHaveCSS('top', '4px');
    expect(await button.boundingBox()).toEqual(box);
    await page.emulateMedia({reducedMotion: 'reduce'});
    await expect(surface).toHaveCount(0);
    await expect(button).toHaveAccessibleName('Продолжить');
    await page.emulateMedia({reducedMotion: 'no-preference'});
    await expect(surface).toBeVisible();
});

test('Text uses stagger on keyboard focus and preserves the native label under none', async ({
    page,
}) => {
    const url = '/iframe.html?id=foundations-motion-primitives--text&viewMode=story';
    await page.goto(url);
    const button = page.getByRole('button', {name: 'Продолжить', exact: true});
    const letters = button.locator('.t-motion-letter');
    await expect(letters).toHaveCount(10);
    await page.keyboard.press('Tab');
    await button.focus();
    await expect(button).toHaveClass(/t-motion-hover/);
    await expect(letters.nth(1)).toHaveCSS('transition-delay', '0.012s');
    await expect(button).toHaveAccessibleName('Продолжить');
    await page.goto(url + '&args=level:none');
    await expect(button).toHaveAccessibleName('Продолжить');
    await expect(letters).toHaveCount(0);
});

test('Carousel icon buttons inherit Motion and preserve navigation and their names', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=components-carousel--playground&viewMode=story&globals=motion:expressive',
    );
    const next = page.getByRole('button', {name: 'Next', exact: true});
    const previous = page.getByRole('button', {name: 'Previous', exact: true});

    await expect(previous).toBeDisabled();
    await next.hover();
    await expect(next.locator('.t-motion-backdrop')).toHaveCSS('top', '2px');
    await expect(next.locator('.t-motion-letter')).toHaveCount(0);
    await next.click();
    await expect(previous).toBeEnabled();
    await page.emulateMedia({reducedMotion: 'reduce'});
    await expect(next.locator('.t-motion-backdrop')).toHaveCount(0);

    // Taiga selects its native scroll behavior when the carousel is created.
    await page.reload();
    await expect(previous).toBeDisabled();
    await next.click();
    await expect(previous).toBeEnabled();
    await previous.click();
    await expect(previous).toBeDisabled();
});

test('a component without an adapter retains its own transition under none', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=directives-motion--unsupported&viewMode=story&globals=motion:none&args=region:none',
    );
    const checkbox = page.getByRole('checkbox');
    await checkbox.evaluate((element) => {
        element.style.transition = 'opacity 175ms linear';
    });
    await expect(checkbox).toHaveCSS('transition-duration', '0.175s');
    await checkbox.check();
    await expect(checkbox).toBeChecked();
});

test('Text Reveal follows the native positions of right-to-left graphemes', async ({
    page,
}) => {
    await page.goto('/iframe.html?id=foundations-motion-primitives--text&viewMode=story');
    const button = page.locator('otus-primitive-example button.t-sample').first();
    await button.locator('.t-motion-source').evaluate((source) => {
        source.closest('button')!.dir = 'rtl';
        source.firstChild!.textContent = 'שלום';
    });
    const first = button.locator('.t-motion-letter').first();
    await expect(first).toHaveAttribute('data-letter', 'ש');
    const error = await first.evaluate((letter) => {
        const node = letter
            .closest('button')!
            .querySelector('.t-motion-source')!.firstChild!;
        const range = document.createRange();
        range.setStart(node, 0);
        range.setEnd(node, 1);
        return Math.abs(
            range.getBoundingClientRect().left - letter.getBoundingClientRect().left,
        );
    });
    expect(error).toBeLessThan(0.1);
});

test('a touch press follows the finger and releases on cancellation', async ({
    browser,
}) => {
    const context = await browser.newContext({hasTouch: true, isMobile: true});
    try {
        const page = await context.newPage();
        await page.goto(
            (process.env['STORYBOOK_URL'] ?? 'http://127.0.0.1:6006') +
                '/iframe.html?id=foundations-motion-primitives--press&viewMode=story',
        );
        const button = page.getByRole('button', {name: 'Продолжить', exact: true});
        const surface = button.locator('.t-motion-backdrop');
        await expect(surface).toBeVisible();
        const box = (await button.boundingBox())!;
        const session = await context.newCDPSession(page);
        await session.send('Input.dispatchTouchEvent', {
            type: 'touchStart',
            touchPoints: [{x: box.x + box.width / 2, y: box.y + box.height / 2}],
        });
        await expect(surface).toHaveCSS('top', '2px');
        await session.send('Input.dispatchTouchEvent', {
            type: 'touchCancel',
            touchPoints: [],
        });
        await expect(surface).toHaveCSS('top', '0px');
    } finally {
        await context.close();
    }
});

test('Press Controls change both the visible inset and the example code', async ({
    page,
}) => {
    await page.goto('/?path=/story/foundations-motion-primitives--press');
    const canvas = page.frameLocator('#storybook-preview-iframe');
    const button = canvas.getByRole('button', {name: 'Продолжить', exact: true});
    await expect(button).toBeVisible();
    await page.getByRole('slider').press('End');
    await expect(canvas.getByRole('code')).toContainText(
        '--otus-motion-press-inset: 6px',
    );
    await button.hover();
    await expect(button.locator('.t-motion-backdrop')).toHaveCSS('top', '6px');
    await page.locator('#control-level').selectOption({label: 'none'});
    await expect(button.locator('.t-motion-backdrop')).toHaveCount(0);
    await expect(canvas.getByRole('code')).toContainText('otusMotion="none"');
});
