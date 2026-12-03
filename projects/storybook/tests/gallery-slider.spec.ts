import {expect, test} from '@playwright/test';

const galleryStory =
    '/iframe.html?id=components-carousel-media-gallery--mixed&viewMode=story&globals=theme:dark';

test('gallery surface ends with the media at desktop and mobile widths', async ({
    page,
}) => {
    for (const width of [1440, 390]) {
        await page.setViewportSize({width, height: 1200});
        await page.goto(galleryStory);

        const gallery = page.locator('tui-gallery-slider');
        await expect(gallery).toBeVisible();
        const trailingSpace = await gallery.evaluate((element) => {
            return (
                element.parentElement!.getBoundingClientRect().bottom -
                element.getBoundingClientRect().bottom
            );
        });

        expect(trailingSpace).toBe(0);
    }
});

test('gallery tabs stay transparent on hover in dark theme', async ({page}) => {
    await page.setViewportSize({width: 1440, height: 900});
    await page.goto(galleryStory);

    const caption = page.getByRole('button', {name: 'Лаунж-зона', exact: true});
    await caption.hover();
    await expect(caption).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    await expect(caption.locator('.t-motion-backdrop')).toHaveCSS(
        'background-color',
        'rgba(0, 0, 0, 0)',
    );
});

test('video progress follows playback between timeupdate events and stops on pause', async ({
    page,
}) => {
    await page.emulateMedia({reducedMotion: 'reduce'});
    await page.route('https://static.centraluniversity.ru/**/*.mp4', () => {});
    await page.goto(galleryStory);

    const video = page.locator('.t-active video');
    const progress = page.locator('.t-captions [aria-current="true"] .t-progress');
    await video.evaluate((element: HTMLVideoElement) => {
        const start = performance.now();
        Object.defineProperties(element, {
            currentTime: {get: () => (performance.now() - start) / 100},
            duration: {value: 60},
            paused: {value: false, configurable: true},
        });
        element.dispatchEvent(new Event('playing'));
    });

    const readProgress = async (): Promise<number> =>
        progress.evaluate((element) =>
            Number(getComputedStyle(element).getPropertyValue('--t-progress')),
        );

    await expect.poll(readProgress).toBeGreaterThan(0.03);
    await video.evaluate((element) => {
        Object.defineProperty(element, 'paused', {value: true});
        element.dispatchEvent(new Event('pause'));
    });
    const pausedProgress = await readProgress();
    await progress.evaluate(() => new Promise(requestAnimationFrame));
    expect(await readProgress()).toBe(pausedProgress);
});
