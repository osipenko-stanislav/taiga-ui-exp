import {expect, test} from '@playwright/test';

const groups = {
    core: 'spring fade scale slide blur stagger auto-height layout-transition',
    interaction: 'press ripple magnetic tilt highlight shine flip liquid particles',
    text: 'gradient text-highlight morphing rolling reveal rotating shimmering sliding-text splitting swapping typing',
    numbers: 'counting scrolling-number sliding-number',
    reveal: 'fade-reveal slide-reveal scroll-fade zoom-reveal image-zoom',
    layout: 'motion-grid page-transition pinned-list scroll-progress',
    icons: 'icon-transition icon-animation copy-feedback toggle-transition',
};

for (const [group, names] of Object.entries(groups)) {
    for (const name of names.split(' ')) {
        test(`${group} / ${name} responds to interaction and reduced motion`, async ({
            page,
            context,
        }) => {
            test.setTimeout(90_000);
            const errors: string[] = [];

            page.on('pageerror', (error) => errors.push(error.message));
            await context.grantPermissions(['clipboard-read', 'clipboard-write']);
            await page.setViewportSize({width: 375, height: 780});

            await page.emulateMedia({reducedMotion: 'no-preference'});
            const id = `motion-catalog-${group}--${name}`;

            await page.goto(
                `/iframe.html?viewMode=story&id=${id}&globals=motion:expressive&args=experimental:true;duration:1200`,
            );
            await page.waitForFunction((storyId) => {
                const channel = (
                    window as Window & {
                        __STORYBOOK_ADDONS_CHANNEL__?: {
                            last(event: string): readonly unknown[] | undefined;
                        };
                    }
                ).__STORYBOOK_ADDONS_CHANNEL__;

                return channel?.last('storyRendered')?.[0] === storyId;
            }, id);

            if (['press', 'reveal', 'rolling'].includes(name)) {
                const button = page.getByRole('button', {
                    name: 'Продолжить',
                    exact: true,
                });

                await button.focus();
                await expect(button).toHaveClass(/t-motion-hover/);
                await expect(
                    button
                        .locator(
                            name === 'press' ? '.t-motion-backdrop' : '.t-motion-letter',
                        )
                        .first(),
                ).toBeVisible();
                await page.emulateMedia({reducedMotion: 'reduce'});
                await expect(
                    button.locator('.t-motion-backdrop,.t-motion-letter'),
                ).toHaveCount(0);

                return;
            }

            const preview = page.locator('otus-effect-example');
            const host = preview.locator('.t-sample');

            await expect(host).toHaveClass(/otus-effect-host/);
            const action = preview.locator(':scope > button').first();

            await action.click();

            if (name === 'scroll-fade' || name === 'scroll-progress') {
                await expect
                    .poll(async () => host.evaluate((el) => el.scrollTop))
                    .toBeGreaterThan(0);

                if (name === 'scroll-progress') {
                    await expect
                        .poll(async () =>
                            host.evaluate((el) =>
                                Number(
                                    getComputedStyle(el).getPropertyValue(
                                        '--otus-scroll-progress',
                                    ),
                                ),
                            ),
                        )
                        .toBeGreaterThan(0);
                } else {
                    await expect(host).not.toHaveCSS('mask-image', 'none');
                }
            } else {
                if (name === 'highlight') {
                    await host.getByRole('button').last().focus();
                }

                await expect
                    .poll(
                        async () =>
                            host.evaluate(
                                (el) => el.getAnimations({subtree: true}).length,
                            ),
                        {message: `${name} creates a native transition`},
                    )
                    .toBeGreaterThan(0);
                await action.click();
            }

            await expect(preview.locator('code')).toContainText('otusMotionEffect=');
            expect(
                await page.evaluate(
                    () => document.documentElement.scrollWidth <= window.innerWidth,
                ),
            ).toBeTruthy();
            await page.emulateMedia({reducedMotion: 'reduce'});
            await expect(host).not.toHaveClass(/otus-effect-host/);
            await expect(host.locator('.otus-effect-layer')).toHaveCount(0);
            expect(
                await host.evaluate((el) => el.getAnimations({subtree: true}).length),
            ).toBe(0);
            expect(errors).toEqual([]);
        });
    }
}

test('changing Controls updates the public example, timing and the copied code', async ({
    page,
    context,
}) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/?path=/story/motion-catalog-core--slide');
    const preview = page.frameLocator('#storybook-preview-iframe');

    await page.locator('#control-experimental').check();
    await page.locator('#control-duration').press('End');
    const host = preview.locator('.t-sample');

    await preview.getByRole('button', {name: 'Повторить переход'}).click();
    await expect
        .poll(async () =>
            host.evaluate((el) => el.getAnimations()[0]?.effect?.getTiming().duration),
        )
        .toBe(2400);
    await preview.getByRole('button', {name: 'Скопировать пример'}).click();
    expect(await page.evaluate(async () => navigator.clipboard.readText())).toContain(
        '"duration":2400',
    );
    await page.locator('#control-experimental').uncheck();
    await expect(preview.locator('otus-effect-example code')).not.toContainText(
        'otusMotionOptions',
    );
    await page.locator('#control-level').selectOption({label: 'none'});
    await expect(host).not.toHaveClass(/otus-effect-host/);
});

test('typing preserves the bound RTL text, graphemes, and layout after interruption', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-text--typing&args=experimental:true;duration:900&viewMode=story',
    );
    const host = page.locator('.t-sample');

    await expect(host).toBeVisible();
    // Превью проигрывается при появлении в видимой области — ждём, пока анимация завершится.
    await expect
        .poll(() => host.evaluate((el) => el.firstChild?.textContent?.trim()), {
            timeout: 10_000,
        })
        .toBe('Дизайн ✦');
    await expect(host.locator('.otus-effect-layer')).toHaveCount(0);
    // Курсор печати виден и мигает, как в референсе Animate UI.
    await expect
        .poll(() => host.evaluate((el) => getComputedStyle(el, '::after').content))
        .not.toBe('none');
    await host.evaluate((el) => {
        el.setAttribute('dir', 'rtl');
    });
    const replay = page.getByRole('button', {name: 'Повторить переход'});

    // При запуске подпись уже сменилась — кликаем, пока не вернём исходную.
    // В режиме без Zone.js подпись обновляется с задержкой, поэтому после каждого
    // клика ждём смены текста, а не читаем DOM сразу.
    for (let i = 0; i < 4; i++) {
        const label = await host.evaluate((el) => el.firstChild?.textContent?.trim());

        if (label === 'Разработка 👩🏽‍💻') {
            break;
        }

        await replay.click();
        await expect
            .poll(() => host.evaluate((el) => el.firstChild?.textContent?.trim()), {
                timeout: 3000,
            })
            .not.toBe(label);
    }
    const original = await host.evaluate((el) => el.firstChild?.textContent);

    expect(original).toContain('👩🏽‍💻');
    const layer = host.locator('.otus-effect-layer');

    // Слой виден сразу после клика, пока печать ещё идёт.
    await expect(layer).toHaveAttribute('aria-hidden', 'true');
    expect(await layer.locator(':scope > span').count()).toBeGreaterThanOrEqual(8);
    const before = await host.boundingBox();

    await expect(layer).toHaveCount(0);
    expect(await host.boundingBox()).toEqual(before);
    await expect(host).toHaveText(original!);
});

test('Text Roll on Button and a standalone label uses the same surface tokens', async ({
    page,
}) => {
    for (const [id, selector] of [
        ['components-button--playground', 'button[tuiButton]'],
        ['foundations-motion-primitives--text', 'otus-primitive-example button.t-sample'],
    ] as const) {
        await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=motion:expressive`);
        const host = page.locator(selector).first();

        await host.evaluate((el) => {
            el.style.setProperty('--otus-text-roll', '750ms linear');
            el.style.setProperty('--otus-motion-roll-distance', '140%');
            el.style.setProperty('--otus-motion-stagger-step', '24ms');
            el.style.setProperty('--otus-motion-stagger-limit', '45ms');
        });
        await host.focus();
        const glyph = host.locator('.t-motion-letter').nth(2);

        await expect(glyph).toHaveCSS('transition-duration', '0.75s');
        await expect(glyph).toHaveCSS('transition-delay', '0.045s');
        await expect
            .poll(async () =>
                glyph.evaluate((el) => {
                    const offset = new DOMMatrix(getComputedStyle(el).transform).m42;

                    return Math.abs(offset / el.getBoundingClientRect().height + 1.4);
                }),
            )
            .toBeLessThan(0.01);
    }
});

test('Magnetic releases its finished transform when the pointer leaves', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-interaction--magnetic&viewMode=story&args=experimental:true;duration:50;distance:32',
    );
    const host = page.locator('.t-sample');

    await host.hover({position: {x: 5, y: 5}});
    const surface = host.getByRole('button', {name: 'Продолжить'});

    await expect
        .poll(async () => surface.evaluate((el) => el.getAnimations()[0]?.playState))
        .toBe('finished');
    await expect(surface).not.toHaveCSS('translate', 'none');
    await page.mouse.move(0, 0);
    await expect(surface).toHaveCSS('translate', 'none');
});

test('Gradient clips its sweep to the label', async ({page}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-text--gradient&viewMode=story&args=experimental:true;duration:850',
    );
    const host = page.locator('.t-sample');

    await page.getByRole('button', {name: 'Повторить переход'}).click();
    await expect(host).toHaveCSS('background-clip', 'text');
    await expect(host).toHaveCSS('-webkit-text-fill-color', 'rgba(0, 0, 0, 0)');
    await expect(host).toContainText('Дизайн');
});

test('Shimmering lights successive glyphs and restores the native label', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-text--shimmering&viewMode=story&args=experimental:true;duration:850',
    );
    const host = page.locator('.t-sample');

    await page.getByRole('button', {name: 'Повторить переход'}).click();
    const delays = await host.evaluate((el) =>
        el.getAnimations({subtree: true}).map((a) => a.effect!.getTiming().delay),
    );

    expect(delays.length).toBeGreaterThan(1);
    expect(delays[1]).toBeGreaterThan(delays[0]!);
    await expect(host.locator('.otus-effect-layer')).toHaveCount(0);
    await expect(host).toContainText('Дизайн');
});

test('Spring responds independently to stiffness, damping and mass', async ({page}) => {
    async function trajectory(parameters: string): Promise<string> {
        await page.goto(
            `/iframe.html?id=motion-catalog-core--spring&viewMode=story&args=experimental:true;${parameters}`,
        );
        const host = page.locator('.t-sample');

        await page.getByRole('button', {name: 'Повторить переход'}).click();
        await expect
            .poll(async () =>
                host.evaluate((el) => el.getAnimations({subtree: true}).length),
            )
            .toBeGreaterThan(0);

        return host.evaluate((el) => {
            const effect = el.getAnimations({subtree: true})[0]!.effect as KeyframeEffect;

            return JSON.stringify([
                effect.getTiming().duration,
                effect.getKeyframes()[15]?.scale,
            ]);
        });
    }

    const baseline = await trajectory('stiffness:220;damping:16;mass:1');

    for (const option of ['stiffness:420', 'damping:36', 'mass:3']) {
        expect(await trajectory(option)).not.toBe(baseline);
    }
});

test('Reveal starts again on viewport entry and respects its inherited none scope', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-reveal--slide-reveal&viewMode=story&args=experimental:true;duration:1200',
    );
    const host = page.locator('.t-sample');

    await expect(host).toHaveClass(/otus-effect-host/);
    await host.evaluate((el) => {
        el.style.marginTop = '200vh';
    });
    await expect
        .poll(async () => host.evaluate((el) => el.getAnimations().length))
        .toBe(0);
    await host.scrollIntoViewIfNeeded();
    await expect
        .poll(async () => host.evaluate((el) => el.getAnimations().length))
        .toBeGreaterThan(0);
    await host.evaluate((el) =>
        el.closest('[data-otus-motion]')!.setAttribute('data-otus-motion', 'none'),
    );
    await expect(host).not.toHaveClass(/otus-effect-host/);
    await expect(host).toBeVisible();
});

test('Magnetic returns through intermediate positions on pointer exit', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-interaction--magnetic&viewMode=story&args=experimental:true;duration:600;distance:32',
    );
    const host = page.locator('.t-sample');

    await host.hover({position: {x: 20, y: 16}});
    await expect
        .poll(async () =>
            host.evaluate((el) => el.firstElementChild?.getAnimations()[0]?.playState),
        )
        .toBe('finished');
    await page.mouse.move(0, 0);
    const surface = host.getByRole('button', {name: 'Продолжить'});

    expect(await surface.evaluate((el) => getComputedStyle(el).translate)).not.toBe(
        'none',
    );
    await expect(surface).toHaveCSS('translate', 'none');
});

test('departing digits stay outside the clip until the last digit settles', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-numbers--sliding-number&viewMode=story&args=experimental:true;duration:600;stagger:100',
    );
    await page.locator('otus-effect-example > button').first().click();
    const layer = page.locator('.t-sample > .otus-effect-layer');

    await expect(layer).toBeVisible();
    const hidden = await layer.evaluate((el) => {
        const cells = Array.from(el.children).filter(
            (cell) => cell.children.length === 2,
        );

        const outgoing = cells[0]!.lastElementChild!;

        for (const animation of el.getAnimations({subtree: true})) {
            animation.pause();
            animation.currentTime = 750;
        }

        return (
            outgoing.getBoundingClientRect().bottom <=
            cells[0]!.getBoundingClientRect().top + 1
        );
    });

    expect(hidden).toBe(true);
});

test('replaying Tilt from outside the card returns it to rest', async ({page}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-interaction--tilt&viewMode=story&args=experimental:true;duration:450',
    );
    const face = page.locator('.t-sample > article');

    await page.getByRole('button', {name: 'Повторить переход'}).click();
    await expect
        .poll(async () => face.evaluate((el) => el.getAnimations().length))
        .toBe(1);
    await expect
        .poll(async () => face.evaluate((el) => el.getAnimations().length), {
            timeout: 1700,
        })
        .toBe(0);
    await expect(face).toHaveCSS('transform', 'none');
});

test('Text Reveal keeps the original label visible while the incoming glyphs enter', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=foundations-motion-primitives--reveal&viewMode=story&args=level:expressive;duration:900;easing:linear',
    );
    const button = page.locator('button.t-sample');
    const source = button.locator('.t-motion-source');

    await expect(source).toHaveCSS('opacity', '1');
    await button.focus();
    await expect
        .poll(async () => source.evaluate((el) => Number(getComputedStyle(el).opacity)), {
            timeout: 600,
        })
        .toBeLessThan(1);
    expect(
        await source.evaluate((el) => Number(getComputedStyle(el).opacity)),
    ).toBeGreaterThan(0);
    await expect(source).toHaveCSS('opacity', '0');
    await expect(button).toHaveAccessibleName('Продолжить');
});

for (const [level, expectedDuration] of [
    ['medium', 480],
    ['expressive', 800],
] as const) {
    test(`Slide uses the resolved ${level} presentation timing`, async ({page}) => {
        await page.goto(
            `/iframe.html?id=motion-catalog-core--slide&viewMode=story&globals=motion:${level}`,
        );
        const host = page.locator('.t-sample');

        await page.locator('.t-replay').click();
        await expect
            .poll(async () =>
                host.evaluate(
                    (element) => element.getAnimations()[0]?.effect?.getTiming().duration,
                ),
            )
            .toBeCloseTo(expectedDuration, 0);
    });
}

test('Slide reference crosses its resting position before settling', async ({page}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-core--slide&viewMode=story&args=reference:true',
    );
    const host = page.locator('otus-effect-example .t-sample');

    await page.getByRole('button', {name: 'Повторить переход'}).click();
    const positions = await host.evaluate((el) => {
        const animation = el.getAnimations()[0]!;

        animation.pause();

        return [0, 100, 300, 600].map((time) => {
            animation.currentTime = time;

            return Number.parseFloat(getComputedStyle(el).translate.split(' ')[1] ?? '0');
        });
    });

    expect(positions[0]).toBeCloseTo(100);
    expect(positions[1]).toBeCloseTo(51, -1);
    expect(positions[2]).toBeLessThan(0);
    expect(Math.abs(positions[3]!)).toBeLessThan(1);
});

test('Spring accepts a second drag during release and clears its translation under reduce', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-core--spring&viewMode=story&args=reference:true',
    );
    const host = page.locator('.t-sample');
    const face = host.locator('article');

    await expect(host).toHaveClass(/t-motion-draggable/);
    const box = (await face.boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;

    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 70, y + 15, {steps: 5});
    const dragged = (await face.boundingBox())!;

    expect(dragged.x - box.x).toBeCloseTo(70, 0);
    expect(dragged.y - box.y).toBeCloseTo(15, 0);
    await page.mouse.up();
    await page.mouse.down();
    await page.mouse.move(x - 15, y, {steps: 4});
    await expect
        .poll(async () =>
            face.evaluate((el) => Number.parseFloat(getComputedStyle(el).translate)),
        )
        .toBeLessThan(0);
    await page.emulateMedia({reducedMotion: 'reduce'});
    await expect(host).not.toHaveClass(/t-motion-draggable/);
    await expect(face).toHaveCSS('translate', 'none');
    await page.mouse.up();
});

test('Flip starts on its front face and settles there after interrupted hover', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-interaction--flip&viewMode=story&args=reference:true',
    );
    const host = page.locator('.t-faces');
    const front = host.locator('span').first();

    await expect(host).toHaveClass(/otus-effect-host/);
    expect(await front.evaluate((el) => el.getAnimations().length)).toBe(0);
    await expect(front).toHaveCSS('opacity', '1');
    await host.hover();
    await expect
        .poll(async () => front.evaluate((el) => Number(getComputedStyle(el).opacity)))
        .toBeLessThan(0.9);
    await page.mouse.move(0, 0);
    await expect(front).toHaveCSS('opacity', '1');
});

test('the source header keeps its copy action inside the panel on a narrow screen', async ({
    page,
}) => {
    await page.setViewportSize({width: 320, height: 740});
    await page.goto('/iframe.html?id=motion-catalog-core--slide&viewMode=story');
    const header = page.locator('.t-source header');

    await expect(header).toBeVisible();
    expect(
        await header.evaluate(
            (el) =>
                el.querySelector('button')!.getBoundingClientRect().right <=
                el.getBoundingClientRect().right,
        ),
    ).toBe(true);
});

test('a pointer crossing the Highlight gap never starts the next flight outside the host', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-interaction--highlight&viewMode=story',
    );
    const host = page.locator('.t-choices');

    await host.getByRole('button').first().hover();
    await host.dispatchEvent('pointerover');
    await host.getByRole('button').last().hover();
    expect(
        await host.evaluate((el) => {
            const layer = el.querySelector('.otus-effect-layer')!;
            const animation = layer.getAnimations()[0]!;

            animation.pause();
            animation.currentTime = 0;

            return (
                layer.getBoundingClientRect().left >= el.getBoundingClientRect().left - 1
            );
        }),
    ).toBe(true);
});

test('Toggle Transition changes an outline heart into a filled heart', async ({page}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-icons--toggle-transition&viewMode=story',
    );
    const icon = page.locator('.t-icons tui-icon');
    const mask = async () =>
        icon.evaluate((el) => getComputedStyle(el, '::before').maskImage);

    await expect.poll(mask).toContain('heart-lined.svg');
    await icon.click();
    await expect.poll(mask).toContain('heart-filled.svg');
});

test('Auto Height and Page Transition retain elevation on the clipping frame', async ({
    page,
}) => {
    for (const id of ['core--auto-height', 'layout--page-transition']) {
        await page.goto(`/iframe.html?id=motion-catalog-${id}&viewMode=story`);
        const host = page.locator('.t-sample');

        await page.locator('.t-replay').click();
        await expect(host).not.toHaveCSS('box-shadow', 'none');
        await expect(host.locator(':scope > :first-child')).toHaveCSS(
            'box-shadow',
            'none',
        );
    }
});

test('Swapping retains the outgoing word when the new word has fewer graphemes', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-text--swapping&args=experimental:true;duration:1200&viewMode=story',
    );
    await page.locator('.t-replay').click();
    const layer = page.locator('.t-sample > .otus-effect-layer');

    await expect
        .poll(async () =>
            page
                .locator('.t-sample')
                .evaluate((el) => el.firstChild?.textContent?.trim()),
        )
        .toBe('Дизайн');
    expect(await layer.textContent()).toContain('т');
});

test('reversing a page wipe retains the visible boundary between the two pages', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-layout--page-transition&viewMode=story&args=experimental:true;duration:1600;easing:linear',
    );
    const panel = page.locator('.t-page article').first();
    const replay = page.locator('.t-replay');

    await replay.click();
    await expect
        .poll(async () => panel.evaluate((el) => el.getAnimations().length))
        .toBe(1);

    const midpoint = await panel.evaluate((el) => {
        const animation = el.getAnimations()[0]!;

        animation.pause();
        animation.currentTime = 800;

        return getComputedStyle(el).clipPath;
    });

    expect(midpoint).toBe('inset(0px 0px 0px 50%)');
    await replay.click();
    await expect
        .poll(async () =>
            panel.evaluate((el) => {
                const animation = el.getAnimations()[0];

                if (animation?.playState !== 'running') {
                    return null;
                }

                animation.pause();
                animation.currentTime = 0;

                return getComputedStyle(el).clipPath;
            }),
        )
        .toBe('inset(0px 50% 0px 0px)');
});

test('Stagger spaces rows by the expressive interval', async ({page}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-core--stagger&viewMode=story&globals=motion:expressive',
    );
    const list = page.locator('otus-effect-example .t-sample');

    await expect(list).toHaveClass(/otus-effect-host/);
    await page.locator('otus-effect-example > button').first().click();
    expect(
        await list.evaluate((host) =>
            host
                .getAnimations({subtree: true})
                .map((row) => row.effect?.getTiming().delay),
        ),
    ).toEqual([0, 40, 80]);
});

test('Particles stay invisible after landing while later dots finish', async ({page}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-interaction--particles&viewMode=story&args=reference:true',
    );
    await page.locator('otus-effect-example > button').first().click();
    const dots = page.locator('.t-sample .otus-effect-layer i');

    await expect(dots.first()).toBeAttached();
    expect(
        await dots.evaluateAll((items) => {
            const first = items[0]!;

            first.getAnimations()[0]!.finish();

            return getComputedStyle(first).opacity;
        }),
    ).toBe('0');
});

test('A second particle burst keeps the first in flight', async ({page}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-interaction--particles&viewMode=story&args=reference:true',
    );
    const host = page.locator('otus-effect-example .t-sample');

    await expect(host).toHaveClass(/otus-effect-host/);
    await host.evaluate((element: HTMLElement) => {
        element.click();
        element.click();
    });
    const layers = host.locator('.otus-effect-layer');

    await expect(layers).toHaveCount(2, {timeout: 400});
    await expect(layers).toHaveCount(0);
});

test('Splitting keeps the last letters separate within the stagger limit', async ({
    page,
}) => {
    await page.goto(
        '/iframe.html?id=motion-catalog-text--splitting&viewMode=story&args=reference:true',
    );
    await page.locator('otus-effect-example > button').first().click();
    const sample = page.locator('.t-sample');

    await expect
        .poll(async () =>
            sample.evaluate((host) => host.getAnimations({subtree: true}).length),
        )
        .toBeGreaterThan(5);
    const delays = await sample.evaluate((host) =>
        host
            .getAnimations({subtree: true})
            .map((glyph) => glyph.effect!.getTiming().delay),
    );

    expect(delays[delays.length - 1]).toBeCloseTo(200);
    expect(new Set(delays).size).toBe(delays.length);
});

test('Flip carries the surface on each face and keeps one focus target', async ({
    page,
}) => {
    await page.goto('/iframe.html?id=motion-catalog-interaction--flip&viewMode=story');
    const faces = page.locator('.t-faces > span');
    const trigger = page.getByRole('button', {name: 'Продолжить', exact: true});

    await expect(faces).toHaveCount(2);

    for (const face of await faces.all()) {
        await expect(face).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)', {
            timeout: 500,
        });
    }

    await trigger.focus();
    await expect(trigger).toBeFocused();
    await expect(faces.last()).toHaveCSS('opacity', '1');
});
