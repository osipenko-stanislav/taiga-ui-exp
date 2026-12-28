import {expect, test} from '@playwright/test';

test('Brand letter positions preserve native Core kerning and ligatures', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=components-button--playground&viewMode=story&globals=motion:expressive',
    );
    const button = page.locator('button[tuiButton]');

    await expect(button).toHaveAccessibleName('Continue');
    const differences = await button.evaluate(async (element) => {
        await element.ownerDocument.fonts.ready;
        const source = element.querySelector('.t-motion-source')!;
        const text = source.firstChild!;
        const range = element.ownerDocument.createRange();
        let offset = text.textContent!.indexOf(text.textContent!.trim());

        return Array.from(element.querySelectorAll('.t-motion-letter'), (letter) => {
            const segment = letter.getAttribute('data-letter')!;

            range.setStart(text, offset);
            range.setEnd(text, offset + segment.length);
            offset += segment.length;
            const expected = range.getBoundingClientRect();
            const actual = letter.getBoundingClientRect();

            return {
                letter: segment,
                left: actual.left - expected.left,
                width: actual.width - expected.width,
            };
        });
    });

    expect(differences).toHaveLength(8);

    for (const difference of differences) {
        expect(Math.abs(difference.left), `${difference.letter} position`).toBeLessThan(
            0.1,
        );
        expect(Math.abs(difference.width), `${difference.letter} width`).toBeLessThan(
            0.1,
        );
    }
});

test('OTUS motion tokens configure backdrop and letter transitions', async ({page}) => {
    await page.goto(
        '/iframe.html?id=components-button--playground&viewMode=story&globals=motion:expressive',
    );
    const button = page.locator('button[tuiButton]').first();

    await expect(button).toBeVisible();
    await button.evaluate((element) => {
        element.style.setProperty('--otus-text-roll', '1200ms linear');
        element.style.setProperty('--otus-button-bg', '500ms ease-in-out');
    });
    await expect(button.locator('.t-motion-backdrop')).toHaveCSS(
        'transition-duration',
        '0.5s',
    );
    await expect(button.locator('.t-motion-backdrop')).toHaveCSS(
        'transition-timing-function',
        'ease-in-out',
    );
    await expect(button.locator('.t-motion-letter').first()).toHaveCSS(
        'transition-duration',
        '1.2s',
    );
    await expect(button.locator('.t-motion-letter').first()).toHaveCSS(
        'transition-timing-function',
        'linear',
    );
});

test('OTUS motion tokens appear beside Taiga tokens in the Animation styles', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=foundations-motion--tokens&viewMode=story&globals=motion:expressive',
    );
    await expect(page.locator('[data-token="--otus-text-roll"]')).toContainText(
        'calc(300ms / 0.6) cubic-bezier(0.35, 1.3, 0.25, 1)',
    );
    await expect(page.locator('[data-token="--otus-button-bg"]')).toContainText(
        'calc(300ms / 0.6) cubic-bezier(0.35, 1.3, 0.25, 1)',
    );
});

test('motion profiles configure the same button without changing its label', async ({
    page,
}) => {
    for (const [motion, letters] of [
        ['expressive', 8],
        ['minimal', 0],
    ] as const) {
        await page.goto(
            `/iframe.html?id=components-button--playground&viewMode=story&globals=motion:${motion}`,
        );
        const button = page.locator('button[tuiButton]');

        await expect(button).toBeVisible();
        await expect(button).toHaveAccessibleName('Continue');
        await expect(button.locator('.t-motion-letter')).toHaveCount(letters);
    }
});

test('button stories use shared motion without runtime errors', async ({page}) => {
    const errors: string[] = [];

    page.on('pageerror', (error) => errors.push(error.message));

    for (const story of [
        'playground',
        'secondary',
        'with-icons',
        'hover',
        'active',
        'focus',
    ]) {
        await page.goto(
            `/iframe.html?id=components-button--${story}&viewMode=story&globals=motion:expressive`,
        );
        const button = page.locator('button[tuiButton]').first();

        await expect(button).toBeVisible();
        await expect(button.locator(':scope > .t-motion-backdrop')).toHaveCount(1);
        await expect(button.locator('.t-motion-letter').first()).toBeAttached();
    }

    expect(errors).toEqual([]);
});

test('destructive buttons keep the semantic negative background in every theme and motion profile', async ({
    page,
}) => {
    for (const theme of ['light', 'dark']) {
        for (const motion of ['none', 'minimal', 'medium', 'expressive']) {
            for (const size of ['xs', 's', 'm', 'l']) {
                await page.goto(
                    `/iframe.html?id=components-button--playground&viewMode=story&args=appearance:destructive;size:${size}&globals=theme:${theme};motion:${motion}`,
                );

                const result = await page
                    .locator('button[tuiButton]')
                    .evaluate((element) => {
                        const backdrop = element.querySelector('.t-motion-backdrop');
                        const visibleBackground = backdrop
                            ? getComputedStyle(backdrop).backgroundColor
                            : getComputedStyle(element).backgroundColor;

                        return {
                            appearance: element.getAttribute('data-appearance'),
                            visibleBackground,
                            negativeBackground: getComputedStyle(
                                element,
                            ).getPropertyValue('--tui-status-negative'),
                        };
                    });

                expect(result.appearance).toBe('primary-destructive');
                expect(result.negativeBackground).not.toBe('');
                expect(result.visibleBackground).not.toBe('rgba(0, 0, 0, 0)');
                expect(result.visibleBackground).not.toBe('transparent');
            }
        }
    }
});

for (const direction of ['otus-core', 'otus-brand']) {
    test(`API Preview shares button motion in ${direction} mode`, async ({page}) => {
        await page.goto(
            `/iframe.html?id=components-button--playground&viewMode=story&globals=motion:${direction === 'otus-brand' ? 'expressive' : 'medium'}`,
        );
        const button = page.locator('button[tuiButton]').first();

        await expect(button).toBeVisible();
        await expect(button.locator('.t-motion-backdrop')).toHaveCount(1);
        await expect(button).toHaveAccessibleName('Continue');
        await button.hover();
        await expect(button.locator('.t-motion-backdrop')).toHaveCSS('top', '2px');
        await expect(button.locator('.t-motion-letter')).toHaveCount(
            direction === 'otus-brand' ? 8 : 0,
        );
    });
}

test('Reduced motion disables the button backdrop before interaction', async ({page}) => {
    await page.goto(
        '/iframe.html?id=components-button--playground&viewMode=story&globals=motion:none',
    );
    const button = page.getByRole('button', {name: 'Continue', exact: true});

    await expect(button).toBeVisible();
    await expect(button).not.toHaveClass(/t-motion-button/);
    await expect(button.locator('.t-motion-backdrop')).toHaveCount(0);

    await button.hover();
    await expect(button.locator('.t-motion-backdrop')).toHaveCount(0);

    await button.focus();
    await expect(button).toBeFocused();
    await expect(button.locator('.t-motion-backdrop')).toHaveCount(0);
});

test('backdrop motion follows Taiga duration and easing tokens', async ({page}) => {
    await page.goto('/iframe.html?id=components-button--playground&viewMode=story');
    const button = page.getByRole('button', {name: 'Continue', exact: true});
    const backdrop = button.locator('.t-motion-backdrop');

    await expect(button).toBeVisible();
    await button.evaluate((element) => {
        const theme = element.ownerDocument.documentElement;

        theme.style.setProperty('--tui-duration', '720ms');
        theme.style.setProperty(
            '--tui-curve-productive-standard',
            'cubic-bezier(0.25, 0.1, 0.25, 1)',
        );
    });
    await expect(backdrop).toHaveCSS(
        'transition-property',
        'inset, background-color, box-shadow',
    );
    await expect(backdrop).toHaveCSS('transition-duration', '0.72s');
    await expect(backdrop).toHaveCSS(
        'transition-timing-function',
        'cubic-bezier(0.25, 0.1, 0.25, 1)',
    );
});

test('medium backdrop transition exposes start, middle and end states', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=components-button--playground&viewMode=story&globals=motion:medium',
    );
    const button = page.getByRole('button', {name: 'Continue', exact: true});
    const backdrop = button.locator('.t-motion-backdrop');

    await button.evaluate((element) =>
        element.style.setProperty('--otus-button-bg', '5s linear'),
    );
    await button.hover();
    const samples = await button.evaluate((element) => {
        const backdrop = element.querySelector<HTMLElement>('.t-motion-backdrop')!;
        const transition = backdrop
            .getAnimations()
            .find(
                (animation) =>
                    animation instanceof CSSTransition &&
                    animation.transitionProperty === 'top',
            );

        if (!transition) {
            return null;
        }

        transition.pause();
        transition.currentTime = 0;
        const start = getComputedStyle(backdrop).top;

        transition.currentTime =
            Number(transition.effect?.getComputedTiming().duration) / 2;
        const middle = getComputedStyle(backdrop).top;

        transition.finish();
        const end = getComputedStyle(backdrop).top;

        return {start, middle, end};
    });

    expect(samples).not.toBeNull();
    expect(samples!.start).toBe('0px');
    expect(samples!.middle).not.toBe(samples!.start);
    expect(samples!.middle).not.toBe(samples!.end);
    expect(samples!.end).toBe('2px');
    await expect(backdrop).toHaveCSS('top', '2px');
});

test('switching modes preserves the label text and button width', async ({page}) => {
    const widths: number[] = [];

    for (const direction of ['otus-core', 'otus-brand']) {
        await page.goto(
            `/iframe.html?id=components-button--with-icons&viewMode=story&globals=motion:${direction === 'otus-brand' ? 'expressive' : 'medium'}`,
        );
        const button = page.getByRole('button', {name: 'Continue', exact: true});

        await expect(button.locator('.t-motion-label')).toHaveText('Continue');
        widths.push((await button.boundingBox())!.width);
    }

    expect(widths[1]).toBeCloseTo(widths[0]!, 0);
});

test('keeps the native Taiga appearance and metrics in every interaction state', async ({
    page,
}) => {
    for (const story of ['playground', 'hover', 'active', 'disabled', 'loading']) {
        await page.goto(
            `/iframe.html?id=components-button--${story}&viewMode=story&globals=motion:expressive`,
        );
        const button = page.getByRole('button', {name: 'Continue', exact: true});

        await expect(button).toBeVisible();
        const reference = await button.evaluate((element) => {
            const native = element.cloneNode(false) as HTMLElement;

            // The reference keeps Taiga state and appearance but has no OTUS surface.
            native.classList.remove(
                ...Array.from(native.classList).filter((name) =>
                    name.startsWith('t-motion-'),
                ),
            );
            native.removeAttribute('data-button-motion');
            native.removeAttribute('data-otus-motion-level');
            native.textContent = 'Continue';
            element.parentElement!.append(native);
            const styles = getComputedStyle(native);
            const result = {
                background: styles.backgroundColor,
                radius: styles.borderRadius,
                padding: styles.padding,
                font: styles.font,
            };

            native.remove();

            return result;
        });

        const backdrop = button.locator('.t-motion-backdrop');

        await expect(backdrop).toHaveCSS('background-color', reference.background);
        await expect(backdrop).toHaveCSS('border-radius', reference.radius);
        await expect(backdrop).toHaveCSS('opacity', '1');
        await expect(button).toHaveCSS('padding', reference.padding);
        await expect(button).toHaveCSS('font', reference.font);
    }
});

for (const brand of ['otus-university', 'otus-tech', 'otus-design', 'otus-nature']) {
    for (const direction of ['otus-core', 'otus-brand']) {
        test(`${brand} / ${direction}: shrinks only the backdrop and rolls only Brand labels`, async ({
            page,
        }) => {
            await page.goto(
                `/iframe.html?id=components-button--playground&viewMode=story&globals=brand:${brand};motion:${direction === 'otus-brand' ? 'expressive' : 'medium'}`,
            );
            await expect(page.locator('tui-root')).toHaveAttribute('data-brand', brand);
            const button = page.getByRole('button', {name: 'Continue', exact: true});
            const backdrop = button.locator('.t-motion-backdrop');
            const label = button.locator('.t-motion-label');

            await expect(button).toBeVisible();
            await expect(backdrop).toHaveCSS('top', '0px');
            await expect(button).toHaveCSS('height', '56px');
            await page.evaluate(async () => document.fonts.ready);
            const buttonBox = await button.boundingBox();
            const labelBox = await label.boundingBox();

            await button.hover();
            await expect(backdrop).toHaveCSS('top', '2px');
            await expect(backdrop).toHaveCSS('left', '2px');
            expect(await button.boundingBox()).toEqual(buttonBox);
            expect(await label.boundingBox()).toEqual(labelBox);
            await expect(button.locator('.t-motion-letter')).toHaveCount(
                direction === 'otus-brand' ? 8 : 0,
            );

            if (direction === 'otus-brand') {
                await expect(button.locator('.t-motion-letter').first()).not.toHaveCSS(
                    'transform',
                    'none',
                );
            }

            await page.mouse.move(500, 300);
            await expect(backdrop).toHaveCSS('top', '0px');
            await expect(button).toHaveAccessibleName('Continue');
        });
    }
}

for (const story of ['disabled', 'loading']) {
    test(`${story} does not animate`, async ({page}) => {
        await page.goto(
            `/iframe.html?id=components-button--${story}&viewMode=story&globals=motion:expressive`,
        );
        const button = page.locator('button[tuiButton]');

        await expect(button).toBeVisible();
        await button.hover({force: true});
        await expect(button.locator('.t-motion-backdrop')).toHaveCSS('top', '0px');
        await expect(button.locator('.t-motion-letter').first()).toHaveCSS(
            'transform',
            'none',
        );
    });
}

test('reduced motion keeps Brand text static', async ({page}) => {
    await page.emulateMedia({reducedMotion: 'reduce'});
    await page.goto(
        '/iframe.html?id=components-button--playground&viewMode=story&globals=motion:expressive',
    );
    const button = page.getByRole('button', {name: 'Continue', exact: true});

    await button.hover();
    await expect(button.locator('.t-motion-backdrop, .t-motion-letter')).toHaveCount(0);
    await expect(button).toHaveCSS('transition-duration', '0s');
    await expect(button).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(button).toHaveAccessibleName('Continue');

    const background = await button.evaluate(
        (element) => getComputedStyle(element).backgroundColor,
    );

    await page.emulateMedia({reducedMotion: 'no-preference'});
    await expect(button.locator('.t-motion-backdrop')).toHaveCSS(
        'background-color',
        background,
    );
    await expect(button.locator('.t-motion-letter')).toHaveCount(8);
});

test('touch does not trigger hover animation', async ({browser}) => {
    const context = await browser.newContext({
        viewport: {width: 390, height: 844},
        isMobile: true,
        hasTouch: true,
    });

    const page = await context.newPage();

    await page.goto(
        '/iframe.html?id=components-button--playground&viewMode=story&globals=motion:expressive',
    );
    const button = page.getByRole('button', {name: 'Continue', exact: true});
    const backdrop = button.locator('.t-motion-backdrop');

    await expect(button).toBeVisible();
    await button.tap();
    await expect(backdrop).toHaveCSS('top', '0px');
    await expect(button.locator('.t-motion-letter').first()).toHaveCSS(
        'transform',
        'none',
    );
    await context.close();
});

test('keyboard focus rolls the label without changing the normal Taiga color', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=components-button--playground&viewMode=story&globals=motion:expressive',
    );
    const button = page.getByRole('button', {name: 'Continue', exact: true});
    const backdrop = button.locator('.t-motion-backdrop');

    await expect(button).toBeVisible();
    const color = await backdrop.evaluate(
        (element) => getComputedStyle(element).backgroundColor,
    );

    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expect(backdrop).toHaveCSS('top', '2px');
    await expect(backdrop).toHaveCSS('background-color', color);
});

test('Button transfers its static appearance to the motion backdrop', async ({page}) => {
    await page.goto(
        '/iframe.html?id=components-button--playground&viewMode=story&globals=motion:medium',
    );
    const button = page.locator('button[tuiButton]').first();
    const backdrop = button.locator('.t-motion-backdrop');

    await expect(backdrop).toBeVisible();
    await expect(backdrop).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(button).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');

    const background = await backdrop.evaluate(
        (element) => getComputedStyle(element).backgroundColor,
    );

    await button.evaluate((element) =>
        element.closest('[data-otus-motion]')!.setAttribute('data-otus-motion', 'none'),
    );
    await expect(backdrop).toHaveCount(0);
    await expect(button).toHaveCSS('background-color', background);
});

test('Opposite uses the Taiga appearance backed by accent-opposite', async ({page}) => {
    await page.goto(
        '/iframe.html?id=components-button--playground&viewMode=story&args=appearance:opposite&globals=motion:medium',
    );
    const button = page.locator('button[tuiButton]').first();

    await expect(button).toBeVisible();
    expect(await button.getAttribute('data-appearance')).toBe('primary-grayscale');
    await expect(button.locator('.t-motion-backdrop')).not.toHaveCSS(
        'background-color',
        'rgba(0, 0, 0, 0)',
    );
});

test('only an Angular directive attaches Button Motion', async ({page}) => {
    await page.goto(
        '/iframe.html?id=components-button--without-motion&viewMode=story&globals=motion:expressive',
    );
    const button = page.getByRole('button', {name: 'Continue', exact: true});

    await button.hover();
    await expect(button).not.toHaveClass(/t-motion-button/);
    await expect(button).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(button.locator('.t-motion-backdrop, .t-motion-label')).toHaveCount(0);
});

test('motion survives interrupted interaction and changes to the bound label', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=components-button--playground&viewMode=story&globals=motion:expressive',
    );
    const button = page.locator('button[tuiButton][otusMotion]').first();

    await button.hover();
    await page.mouse.move(0, 0);
    await button.hover();
    await button.evaluate((element) => {
        element.querySelector('.t-motion-source')!.firstChild!.textContent = ' Confirm ';
    });
    await expect(button).toHaveAccessibleName('Confirm');
    await expect(button.locator('.t-motion-backdrop')).toHaveCount(1);
    await expect(button.locator('.t-motion-label')).toHaveCount(1);
    await expect(button.locator('.t-motion-letter')).toHaveCount(7);
    await expect(button.locator('.t-motion-backdrop')).toHaveCSS('top', '2px');
});

test('switching Motion off preserves native scroll timelines and Button geometry', async ({
    page,
}) => {
    const errors: string[] = [];

    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(
        '/iframe.html?id=components-button--with-icons&viewMode=story&globals=motion:expressive',
    );
    const button = page.getByRole('button', {name: 'Continue', exact: true});

    await button.hover();
    await expect(button.locator('.t-motion-backdrop')).toHaveCSS('top', '2px');

    const width = await button.evaluate(
        (element) => element.getBoundingClientRect().width,
    );

    for (const level of ['none', 'medium', 'minimal', 'expressive']) {
        await button.evaluate(
            (element, value) =>
                element
                    .closest('[data-otus-motion]')!
                    .setAttribute('data-otus-motion', value),
            level,
        );
        await expect(button.locator('.t-motion-backdrop')).toHaveCount(
            level === 'none' ? 0 : 1,
        );
        expect(
            await button.evaluate((element) => element.getBoundingClientRect().width),
        ).toBe(width);
    }

    await expect(button.locator('.t-motion-letter')).toHaveCount(8);
    expect(errors).toEqual([]);
});
