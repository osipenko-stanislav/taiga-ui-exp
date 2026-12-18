import {NgTemplateOutlet} from '@angular/common';
import {
    afterNextRender,
    afterRenderEffect,
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    type ElementRef,
    inject,
    input,
    model,
    signal,
    viewChild,
    viewChildren,
} from '@angular/core';
import {TuiButton} from '@taiga-ui/core/components/button';

import {type TuiGallerySliderItem} from './gallery-slider.types';

@Component({
    selector: 'tui-gallery-slider',
    imports: [NgTemplateOutlet, TuiButton],
    templateUrl: './gallery-slider.template.html',
    styleUrl: './gallery-slider.style.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {role: 'region', '[attr.aria-label]': 'label()'},
})
export class TuiGallerySlider {
    private readonly viewport = viewChild<ElementRef<HTMLElement>>('viewport');
    private readonly slides = viewChildren<ElementRef<HTMLElement>>('slide');
    protected readonly videos = viewChildren<ElementRef<HTMLVideoElement>>('video');
    private readonly swipeIndex = signal<number | null>(null);
    private readonly failedItems = signal<ReadonlySet<TuiGallerySliderItem>>(new Set());
    private readonly progress = signal({index: -1, value: 0});
    private progressFrame = 0;
    private progressVideo?: HTMLVideoElement;

    public readonly items = input.required<readonly TuiGallerySliderItem[]>();
    public readonly index = model(0);
    public readonly autoplay = input(false);
    public readonly label = input.required<string>();
    protected readonly paused = signal(false);
    protected readonly reducedMotion = signal(false);

    protected readonly active = computed(() => {
        const index = this.index();

        return Math.min(
            Math.max(0, Number.isInteger(index) ? index : 0),
            this.items().length - 1,
        );
    });
    protected readonly failed = computed(() => this.failedItems());
    protected readonly currentProgress = computed(() => {
        const progress = this.progress();

        return progress.index === this.active() ? progress.value : 0;
    });

    constructor() {
        const destroyRef = inject(DestroyRef);

        destroyRef.onDestroy(() => cancelAnimationFrame(this.progressFrame));
        afterNextRender(() => {
            const media = matchMedia('(prefers-reduced-motion: reduce)');
            const syncMotion = (): void => this.reducedMotion.set(media.matches);

            syncMotion();
            media.addEventListener('change', syncMotion);
            destroyRef.onDestroy(() => media.removeEventListener('change', syncMotion));
        });

        afterRenderEffect({
            mixedReadWrite: () => {
                const active = this.active();
                const viewport = this.viewport()?.nativeElement;
                const slide = this.slides()[active]?.nativeElement;
                const reducedMotion = this.reducedMotion();

                for (const {nativeElement} of this.videos()) {
                    if (
                        (this.paused() ||
                            (this.autoplay() && reducedMotion) ||
                            !slide?.contains(nativeElement)) &&
                        !nativeElement.paused
                    ) {
                        nativeElement.pause();
                    }
                }

                const activeVideo = slide?.querySelector<HTMLVideoElement>('video');

                if (
                    this.autoplay() &&
                    activeVideo?.paused &&
                    !this.paused() &&
                    !reducedMotion
                ) {
                    void activeVideo.play().catch(() => undefined);
                }

                if (viewport && slide && this.swipeIndex() !== active) {
                    this.center(viewport, slide);
                }
            },
        });
    }

    protected select(index: number): void {
        this.swipeIndex.set(null);
        this.index.set(index);
    }

    protected updateProgress(video: HTMLVideoElement, index: number): void {
        if (
            index === this.active() &&
            Number.isFinite(video.duration) &&
            video.duration > 0
        ) {
            this.progress.set({index, value: video.currentTime / video.duration});
        }
    }

    protected startProgress(video: HTMLVideoElement, index: number): void {
        if (index !== this.active()) {
            return;
        }

        cancelAnimationFrame(this.progressFrame);
        this.progressVideo = video;

        const tick = (): void => {
            if (
                index !== this.active() ||
                video.paused ||
                video.ended ||
                !video.isConnected
            ) {
                this.stopProgress(video, index);

                return;
            }

            this.updateProgress(video, index);
            this.progressFrame = requestAnimationFrame(tick);
        };

        tick();
    }

    protected stopProgress(video: HTMLVideoElement, index: number): void {
        if (this.progressVideo === video) {
            cancelAnimationFrame(this.progressFrame);
            this.progressVideo = undefined;
            this.updateProgress(video, index);
        }
    }

    protected selectNext(index: number): void {
        const length = this.items().length;

        if (
            this.autoplay() &&
            !this.reducedMotion() &&
            index === this.active() &&
            length > 1
        ) {
            this.select((this.active() + 1) % length);
        }
    }

    protected onScrollEnd(): void {
        const viewport = this.viewport()?.nativeElement;

        if (!viewport || viewport.scrollWidth <= viewport.clientWidth) {
            return;
        }

        const center = this.midpoint(viewport);
        let nearest = this.active();
        let distance = Infinity;

        this.slides().forEach(({nativeElement}, index) => {
            const nextDistance = Math.abs(center - this.midpoint(nativeElement));

            if (nextDistance < distance) {
                nearest = index;
                distance = nextDistance;
            }
        });
        this.swipeIndex.set(nearest);
        this.index.set(nearest);
    }

    protected onKeyboard(event: KeyboardEvent): void {
        if (
            !(event.target instanceof HTMLButtonElement) ||
            !event.target.classList.contains('t-caption')
        ) {
            return;
        }

        const length = this.items().length;
        const rtl =
            getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
        const step = rtl ? -1 : 1;
        const target = {
            ArrowLeft: (this.active() - step + length) % length,
            ArrowRight: (this.active() + step + length) % length,
            Home: 0,
            End: length - 1,
        }[event.key];

        if (target === undefined) {
            return;
        }

        event.preventDefault();
        this.select(target);
        (event.currentTarget as HTMLElement)
            .querySelectorAll<HTMLButtonElement>('.t-caption')
            [target]?.focus({preventScroll: true});
    }

    protected markFailed(item: TuiGallerySliderItem): void {
        this.failedItems.update((items) => new Set(items).add(item));
    }

    private midpoint(element: HTMLElement): number {
        const {left, width} = element.getBoundingClientRect();

        return left + width / 2;
    }

    private center(container: HTMLElement, item: HTMLElement): void {
        container.scrollBy({
            left: this.midpoint(item) - this.midpoint(container),
            behavior: 'instant',
        });
    }
}
