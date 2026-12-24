import {expect, test} from '@playwright/test';

import {OTUS_MOTION_MAPPING} from '../src/generated/catalog';

const adapters = [
    ['components-toast--example-1', '[tuiToast]', undefined],
    ['components-file--example-1', '[tuiFile]', undefined],
    ['navigation-segmented--example-1', 'tui-segmented > button', undefined],
    ['components-checkbox--playground', '[tuiCheckbox]', undefined],
    ['form-toggles-radio--example-1', '[tuiRadio]', undefined],
    ['form-toggles-switch--example-1', '[tuiSwitch]', undefined],
] as const;

test('motion aliases match the OTUS token mapping', () => {
    expect(OTUS_MOTION_MAPPING.schemaVersion).toBe(1);
    expect(OTUS_MOTION_MAPPING.aliases).toMatchObject({
        feedback: '--otus-motion-curve-feedback',
        enter: '--otus-motion-curve-enter-active',
        exit: '--otus-motion-curve-exit-active',
        activeDuration: '--otus-motion-duration-active',
        activeDistance: '--otus-motion-distance-active',
        activeStagger: '--otus-motion-stagger-active',
    });
    expect(OTUS_MOTION_MAPPING.policy.reducedMotionLevel).toBe('none');
});

for (const [story, selector, pseudo] of adapters) {
    test(`${selector} receives the OTUS motion duration`, async ({page}) => {
        await page.goto(`/iframe.html?id=${story}&viewMode=story&globals=motion:medium`);
        const element = page.locator(selector).first();

        await expect(element).toBeVisible();
        await expect
            .poll(async () =>
                element.evaluate(
                    (node, pseudoElement) =>
                        getComputedStyle(node, pseudoElement).transitionDuration,
                    pseudo,
                ),
            )
            .not.toBe('0s');
    });
}

test('ProgressBar motion adapter is included in the compiled styles', async ({page}) => {
    await page.goto(
        '/iframe.html?id=components-progress-progresssegmented--example-1&viewMode=story&globals=motion:medium',
    );

    const hasRule = await page.evaluate(() =>
        Array.from(document.styleSheets).some((sheet) => {
            try {
                return Array.from(sheet.cssRules).some((rule) =>
                    rule.cssText.includes('[tuiprogressbar]::-webkit-progress-value'),
                );
            } catch {
                return false;
            }
        }),
    );

    expect(hasRule).toBe(true);
});
