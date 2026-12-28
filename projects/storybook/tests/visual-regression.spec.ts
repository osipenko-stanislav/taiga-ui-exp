import {expect, type FrameLocator, type Locator, type Page, test} from '@playwright/test';

type Theme = 'dark' | 'light';

type ViewportName = 'desktop' | 'mobile';

const VIEWPORTS: Readonly<Record<ViewportName, {width: number; height: number}>> = {
    desktop: {width: 1280, height: 800},
    mobile: {width: 390, height: 844},
};

const THEMES: readonly Theme[] = ['light', 'dark'];
const CAPTURE_STYLE = `
    *, *::before, *::after {
        animation-delay: -1s !important;
        animation-duration: 0s !important;
        animation-iteration-count: 1 !important;
        transition: none !important;
        caret-color: transparent !important;
    }
`;

const CANVAS_CASES = [
    {
        component: 'button',
        story: 'components-button--playground',
        selector: 'button[tuiButton]',
        state: 'default',
    },
    {
        component: 'button',
        story: 'components-button--disabled',
        selector: 'button[tuiButton]',
        state: 'disabled',
    },
    {
        component: 'badge',
        story: 'components-badges-badge--api-preview',
        selector: '[tuiBadge]',
        state: 'playground',
    },
    {
        component: 'checkbox',
        story: 'components-checkbox--indeterminate',
        selector: 'input[tuiCheckbox]',
        state: 'indeterminate',
    },
    {
        component: 'textarea',
        story: 'form-textarea--api-preview',
        selector: 'textarea[tuiTextarea]',
        state: 'playground',
    },
    {
        component: 'select',
        story: 'form-select--api-preview',
        selector: 'tui-select, [tuiSelect]',
        state: 'playground',
    },
    {
        component: 'tabs',
        story: 'navigation-tabs-otus-experimental--playground',
        selector: 'tui-tabs',
        state: 'playground',
    },
    {
        component: 'table',
        story: 'components-table-table--playground',
        selector: 'table[tuiTable]',
        state: 'playground',
    },
] as const;

const DOC_CASES = [
    {component: 'button', story: 'components-button--docs'},
    {component: 'badge', story: 'components-badges-badge--docs'},
    {component: 'checkbox', story: 'form-toggles-checkbox--docs'},
    {component: 'textarea', story: 'form-textarea--docs'},
    {component: 'select', story: 'form-select--docs'},
    {component: 'tabs', story: 'navigation-tabs--docs'},
    {component: 'dialog', story: 'components-modals-dialog--docs'},
    {component: 'table', story: 'components-table-table--docs'},
] as const;

const BADGE_CANVAS_COMPOSITIONS = [
    {state: 'playground', story: 'components-badges-badge--api-preview'},
    {state: 'basic', story: 'components-badges-badge--example-1'},
    {state: 'sizes', story: 'components-badges-badge--example-2'},
    {state: 'content-type', story: 'components-badges-badge--example-3'},
    {state: 'long-value', story: 'components-badges-badge--example-4'},
    {state: 'customization', story: 'components-badges-badge--example-5'},
    {state: 'options-with-di', story: 'components-badges-badge--example-6'},
] as const;

const BADGE_DOC_SECTIONS = [
    {name: 'overview', selector: '#overview'},
    {name: 'playground', selector: '#overview .t-otus-docs-page__story'},
    {name: 'variants', selector: '#variants'},
    {name: 'basic', selector: '#components-badges-badge--example-1'},
    {name: 'sizes', selector: '#components-badges-badge--example-2'},
    {name: 'content-type', selector: '#components-badges-badge--example-3'},
    {name: 'long-value', selector: '#components-badges-badge--example-4'},
    {name: 'customization', selector: '#components-badges-badge--example-5'},
    {name: 'options-with-di', selector: '#components-badges-badge--example-6'},
    {name: 'api', selector: '#api'},
] as const;

function storyUrl(story: string, theme: Theme): string {
    return `/iframe.html?id=${story}&viewMode=story&globals=theme:${theme};motion:none;brand:otus-tech`;
}

async function settleCapture(page: Page): Promise<void> {
    await page.addStyleTag({content: CAPTURE_STYLE});
    await page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        );
    });
}

async function settleFrameCapture(frame: FrameLocator): Promise<void> {
    await frame.locator('html').evaluate((html, styleText) => {
        const style = document.createElement('style');

        style.textContent = styleText;
        html.append(style);
    }, CAPTURE_STYLE);
}

async function assertNoPageOverflow(page: Page): Promise<void> {
    await expect
        .poll(async () =>
            page.evaluate(
                () => document.documentElement.scrollWidth <= window.innerWidth + 1,
            ),
        )
        .toBe(true);
}

async function assertNoFrameOverflow(frame: FrameLocator): Promise<void> {
    await expect
        .poll(async () =>
            frame
                .locator('html')
                .evaluate((element) => element.scrollWidth <= window.innerWidth + 1),
        )
        .toBe(true);
}

async function assertVisibleGeometry(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
    const box = await locator.boundingBox();

    expect(box, 'preview must have a non-empty bounding box').toBeTruthy();
    expect(box!.width, 'preview width must be positive').toBeGreaterThan(0);
    expect(box!.height, 'preview height must be positive').toBeGreaterThan(0);
}

async function assertOverlayInsideViewport(
    root: Locator,
    page: Page,
    selector: string,
): Promise<void> {
    const overlay = root.locator(selector).filter({visible: true}).first();

    if (!(await overlay.count())) {
        return;
    }

    const box = await overlay.boundingBox();
    const viewport = page.viewportSize();

    expect(box).toBeTruthy();
    expect(viewport).toBeTruthy();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(viewport!.width);
    expect(box!.y + box!.height).toBeLessThanOrEqual(viewport!.height);
}

async function assertChildrenInsideFrameViewport(
    frame: FrameLocator,
    root: Locator,
    childSelector = '[tuiBadge]',
): Promise<void> {
    const result = await root.evaluate((element, selector) => {
        const viewport = document.documentElement.getBoundingClientRect();
        const children = [...element.querySelectorAll<HTMLElement>(selector)];

        return {
            viewport: {left: viewport.left, right: viewport.right},
            children: children.map((child) => {
                const rect = child.getBoundingClientRect();

                return {left: rect.left, right: rect.right};
            }),
        };
    }, childSelector);

    for (const child of result.children) {
        expect(
            child.left,
            'preview child must not be clipped on the left',
        ).toBeGreaterThanOrEqual(result.viewport.left - 1);
        expect(
            child.right,
            'preview child must not be clipped on the right',
        ).toBeLessThanOrEqual(result.viewport.right + 1);
    }

    await expect(frame.locator('html')).toBeVisible();
}

async function assertPreviewChildrenInsidePreview(
    root: Locator,
    childSelector = '[tuiBadge]',
): Promise<void> {
    const previews = await root.evaluate(
        (element, selector) =>
            [...element.querySelectorAll<HTMLElement>('main.t-story')].map((preview) => {
                const previewRect = preview.getBoundingClientRect();

                return {
                    preview: {left: previewRect.left, right: previewRect.right},
                    children: [...preview.querySelectorAll<HTMLElement>(selector)].map(
                        (child) => {
                            const rect = child.getBoundingClientRect();

                            return {left: rect.left, right: rect.right};
                        },
                    ),
                };
            }),
        childSelector,
    );

    for (const preview of previews) {
        for (const child of preview.children) {
            expect(
                child.left,
                'preview child must stay inside the preview left edge',
            ).toBeGreaterThanOrEqual(preview.preview.left - 1);
            expect(
                child.right,
                'preview child must stay inside the preview right edge',
            ).toBeLessThanOrEqual(preview.preview.right + 1);
        }
    }
}

for (const viewport of Object.keys(VIEWPORTS) as ViewportName[]) {
    for (const theme of THEMES) {
        test.describe(`visual Canvas ${viewport} ${theme}`, () => {
            test.use({viewport: VIEWPORTS[viewport]});

            for (const testCase of CANVAS_CASES) {
                test(`${testCase.component} ${testCase.state}`, async ({page}) => {
                    await page.goto(storyUrl(testCase.story, theme));
                    const preview = page.locator(testCase.selector).first();

                    await assertVisibleGeometry(preview);
                    await assertNoPageOverflow(page);
                    await settleCapture(page);
                    await expect(preview).toHaveScreenshot(
                        `${testCase.component}-${testCase.state}-${theme}-${viewport}.png`,
                        {animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.005},
                    );
                });
            }
        });

        test.describe(`visual Docs ${viewport} ${theme}`, () => {
            test.use({viewport: VIEWPORTS[viewport]});

            for (const testCase of DOC_CASES) {
                test(`${testCase.component} docs`, async ({page}) => {
                    await page.goto(
                        `/?path=/docs/${testCase.story}&globals=theme:${theme};motion:none;brand:otus-tech`,
                    );
                    const frame = page.frameLocator('#storybook-preview-iframe');
                    const docs = frame.locator('.t-otus-docs-page');
                    const iframe = page.locator('#storybook-preview-iframe');

                    await assertVisibleGeometry(docs);
                    await expect(docs.locator('#overview')).toBeVisible();
                    await expect(
                        docs.locator('#overview .t-otus-docs-page__story').first(),
                    ).toBeVisible();
                    await assertNoFrameOverflow(frame);
                    await settleCapture(page);
                    await settleFrameCapture(frame);
                    await expect(iframe).toHaveScreenshot(
                        `${testCase.component}-docs-${theme}-${viewport}.png`,
                        {animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01},
                    );
                });
            }
        });
    }
}

for (const viewport of Object.keys(VIEWPORTS) as ViewportName[]) {
    for (const theme of THEMES) {
        test.describe(`visual Badge Canvas compositions ${viewport} ${theme}`, () => {
            test.use({viewport: VIEWPORTS[viewport]});

            for (const testCase of BADGE_CANVAS_COMPOSITIONS) {
                test(testCase.state, async ({page}) => {
                    await page.goto(storyUrl(testCase.story, theme));
                    const composition = page.locator('main.t-story');
                    const badge = page.locator('[tuiBadge]').first();

                    await assertVisibleGeometry(composition);
                    await assertVisibleGeometry(badge);
                    await assertNoPageOverflow(page);
                    await settleCapture(page);
                    await expect(composition).toHaveScreenshot(
                        `badge-composition-${testCase.state}-${theme}-${viewport}.png`,
                        {animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01},
                    );
                });
            }
        });
    }
}

for (const viewport of Object.keys(VIEWPORTS) as ViewportName[]) {
    for (const theme of THEMES) {
        test.describe(`visual Badge Docs sections ${viewport} ${theme}`, () => {
            test.use({viewport: VIEWPORTS[viewport]});

            for (const testCase of BADGE_DOC_SECTIONS) {
                test(testCase.name, async ({page}) => {
                    await page.goto(
                        `/?path=/docs/components-badges-badge--docs&globals=theme:${theme};motion:none;brand:otus-tech`,
                    );
                    const frame = page.frameLocator('#storybook-preview-iframe');
                    const section = frame.locator(testCase.selector);
                    const iframe = page.locator('#storybook-preview-iframe');

                    await assertVisibleGeometry(section);
                    await section.scrollIntoViewIfNeeded();
                    await assertPreviewChildrenInsidePreview(section);
                    await assertChildrenInsideFrameViewport(frame, section);
                    await assertNoFrameOverflow(frame);
                    await settleCapture(page);
                    await settleFrameCapture(frame);
                    await expect(iframe).toHaveScreenshot(
                        `badge-docs-section-${testCase.name}-${theme}-${viewport}.png`,
                        {animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01},
                    );
                });
            }

            test('source examples expand without demo-only code', async ({page}) => {
                await page.goto(
                    `/?path=/docs/components-badges-badge--docs&globals=theme:${theme};motion:none;brand:otus-tech`,
                );
                const frame = page.frameLocator('#storybook-preview-iframe');
                const toggles = frame.locator('.t-otus-docs-page__source-toggle');

                await expect(toggles).toHaveCount(7);

                for (let index = 0; index < 7; index++) {
                    await toggles.nth(index).click();
                }

                const sources = frame.locator('.t-otus-docs-page__source pre');

                await expect(sources).toHaveCount(7);
                const text = await frame.locator('.t-otus-docs-page').innerText();

                expect(text).not.toMatch(
                    /TuiDemo|TuiExampleStory|exampleInputs|tui-doc-demo/u,
                );
            });
        });
    }
}

test.describe('visual overlays', () => {
    test.use({viewport: VIEWPORTS.desktop});

    test('Select dropdown stays visible and inside the viewport', async ({page}) => {
        await page.goto(
            '/?path=/docs/form-select--docs&globals=theme:light;motion:none;brand:otus-tech',
        );
        const frame = page.frameLocator('#storybook-preview-iframe');
        const combobox = frame.getByRole('combobox').first();

        await combobox.click();
        await expect(frame.getByRole('listbox').first()).toBeVisible();
        await assertOverlayInsideViewport(
            frame.locator('body'),
            page,
            'tui-dropdown, [role="listbox"]',
        );
        await settleCapture(page);
        await expect(page.locator('#storybook-preview-iframe')).toHaveScreenshot(
            'select-dropdown-light-desktop.png',
            {animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01},
        );
    });

    test('Dialog stays visible and inside the viewport', async ({page}) => {
        await page.goto(
            '/?path=/docs/components-modals-dialog--docs&globals=theme:light;motion:none;brand:otus-tech',
        );
        const frame = page.frameLocator('#storybook-preview-iframe');

        await frame.getByRole('button', {name: /Show/i}).first().click();
        const dialog = frame.getByRole('dialog').first();

        await expect(dialog).toBeVisible();
        await assertOverlayInsideViewport(frame.locator('body'), page, '[role="dialog"]');
        await settleCapture(page);
        await expect(page.locator('#storybook-preview-iframe')).toHaveScreenshot(
            'dialog-open-light-desktop.png',
            {animations: 'disabled', caret: 'hide', maxDiffPixelRatio: 0.01},
        );
    });
});
