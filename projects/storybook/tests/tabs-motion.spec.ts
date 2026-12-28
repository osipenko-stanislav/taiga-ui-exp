import {expect, type Locator, test} from '@playwright/test';

const preview = '/iframe.html?id=navigation-tabs--motion&viewMode=story';

function indicator(tabs: Locator, property: string): Promise<string> {
    return tabs.evaluate(
        (host, key) => getComputedStyle(host, '::before').getPropertyValue(key),
        property,
    );
}

for (const level of ['minimal', 'medium', 'expressive', 'none'] as const) {
    test(`Tabs indicator follows selection and keyboard focus in ${level}`, async ({
        page,
    }) => {
        await page.goto(preview + '&globals=motion:' + level);
        const tabs = page.locator('tui-tabs');
        const first = tabs.getByRole('button', {name: 'Обзор'});
        const second = tabs.getByRole('button', {name: 'Расписание'});
        await expect(first).toHaveAttribute('tabindex', '0');
        await expect(tabs.getByRole('button', {name: 'Архив'})).toBeDisabled();
        await first.focus();
        await first.press('ArrowRight');
        await expect(second).toBeFocused();
        await expect(first).toHaveAttribute('tabindex', '0');
        await second.press('Enter');
        await expect(second).toHaveAttribute('tabindex', '0');
        const offset = await second.evaluate((el: HTMLElement) => el.offsetLeft);
        await expect
            .poll(async () =>
                Math.abs(parseFloat(await indicator(tabs, 'left')) - offset),
            )
            .toBeLessThan(1);
        const duration = parseFloat(await indicator(tabs, 'transition-duration'));
        if (level === 'minimal' || level === 'none') {
            expect(duration).toBe(0);
        } else {
            expect(duration).toBeGreaterThan(0);
            const token =
                level === 'expressive'
                    ? '--tui-curve-expressive-entrance'
                    : '--tui-curve-productive-standard';
            const curve = await tabs.evaluate(
                (el, name) => getComputedStyle(el).getPropertyValue(name).trim(),
                token,
            );
            expect(
                (await indicator(tabs, 'transition-timing-function')).replaceAll(' ', ''),
            ).toBe(curve.replaceAll(' ', ''));
        }
    });
}

test('Tabs retarget an active slide and settle immediately under reduced motion', async ({
    page,
}) => {
    await page.goto(preview + '&globals=motion:medium');
    const tabs = page.locator('tui-tabs');
    const first = tabs.getByRole('button', {name: 'Обзор'});
    const last = tabs.getByRole('button', {name: 'Задания'});
    await expect(first).toHaveAttribute('tabindex', '0');
    await tabs.evaluate((el) =>
        el.style.setProperty('--otus-motion-duration-medium', '2s'),
    );
    await last.click();
    const destination = await last.evaluate((el: HTMLElement) => el.offsetLeft);
    await expect
        .poll(async () => parseFloat(await indicator(tabs, 'left')))
        .toBeGreaterThan(2);
    await first.click();
    const during = parseFloat(await indicator(tabs, 'left'));
    expect(during).toBeGreaterThan(0);
    expect(during).toBeLessThan(destination);
    await page.emulateMedia({reducedMotion: 'reduce'});
    await expect.poll(() => indicator(tabs, 'transition-duration')).toBe('0s');
    await expect.poll(() => indicator(tabs, 'left')).toBe('0px');
    await last.click();
    await expect(last).toHaveAttribute('tabindex', '0');
});

test('vertical Tabs move the indicator along the block axis', async ({page}) => {
    await page.goto(
        '/iframe.html?id=navigation-tabs--example-6&viewMode=story&globals=motion:expressive',
    );
    const tabs = page.locator('tui-tabs[vertical="start"]');
    const target = tabs.getByRole('button', {name: 'Item 2', exact: true});
    await target.click();
    await expect(target).toHaveAttribute('tabindex', '0');
    const top = await target.evaluate((el: HTMLElement) => el.offsetTop);
    await expect
        .poll(async () => Math.abs(parseFloat(await indicator(tabs, 'top')) - top))
        .toBeLessThan(1);
    expect(parseFloat(await indicator(tabs, 'transition-duration'))).toBeGreaterThan(0);
});

test('the horizontal indicator realigns after resizing and changing text direction', async ({
    page,
}) => {
    await page.setViewportSize({width: 390, height: 844});
    await page.goto(preview + '&globals=motion:medium');
    const tabs = page.locator('tui-tabs');
    const selected = tabs.getByRole('button', {name: 'Задания'});
    await selected.click();
    await expect(selected).toHaveAttribute('tabindex', '0');
    await tabs.evaluate((el) => {
        el.setAttribute('dir', 'rtl');
    });
    await tabs.getByRole('button', {name: 'Обзор'}).evaluate((el) => {
        el.style.paddingInline = '1rem';
    });
    await expect
        .poll(() =>
            selected.evaluate((el) => {
                const host = el.parentElement!;
                const right = parseFloat(getComputedStyle(host, '::before').right);
                return Math.abs(
                    right -
                        (host.getBoundingClientRect().right -
                            el.getBoundingClientRect().right -
                            host.scrollLeft),
                );
            }),
        )
        .toBeLessThan(1);
});
