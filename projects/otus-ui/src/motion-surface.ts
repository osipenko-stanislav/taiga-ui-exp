import {DestroyRef, ElementRef, inject, Injectable} from '@angular/core';

import {type OtusMotionSetting} from './motion';
import {MotionText, paintSurface} from './motion-primitives';

interface Interaction {
    readonly level: () => OtusMotionSetting;
    readonly active: (touchPressed: boolean) => boolean;
    readonly press: boolean;
    readonly text: boolean;
    readonly hostClass: string;
}

export function isEngaged(
    host: HTMLElement,
    focused = host.matches(':focus-visible'),
): boolean {
    const hover = host.ownerDocument.defaultView?.matchMedia(
        '(hover: hover) and (pointer: fine)',
    ).matches;

    return focused || Boolean(hover && host.matches(':hover'));
}

@Injectable()
export class MotionSurface {
    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    private readonly observer = new MutationObserver(() => this.refresh());
    private readonly resize = new ResizeObserver(() => this.refresh());
    private readonly labels = new MotionText(this.host.ownerDocument, this.resize);
    private readonly events = new AbortController();
    private touchPressed = false;
    private backdrop?: HTMLSpanElement;
    private interaction?: Interaction;

    constructor() {
        for (const event of [
            'focusin',
            'focusout',
            'pointerenter',
            'pointerleave',
            'pointerdown',
            'pointerup',
            'pointercancel',
        ]) {
            this.host.addEventListener(event, this.paint, {signal: this.events.signal});
        }

        inject(DestroyRef).onDestroy(() => {
            this.events.abort();
            this.observer.disconnect();
            this.resize.disconnect();
            this.clear();
        });
    }

    update(interaction: Interaction | undefined): void {
        if (this.interaction?.hostClass !== interaction?.hostClass) {
            this.clear();
        }
        this.interaction = interaction;
        this.refresh();
    }

    private readonly paint = (event: Event): void => {
        if (!this.interaction || !this.host.dataset.otusMotionLevel) {
            return;
        }

        if (
            event instanceof PointerEvent &&
            event.isPrimary &&
            event.pointerType === 'touch'
        ) {
            this.touchPressed = event.type === 'pointerdown';
        }

        this.observer.disconnect();
        if (this.backdrop) {
            paintSurface(this.host, this.backdrop);
        }
        this.host.classList.toggle(
            't-motion-hover',
            this.interaction.active(this.touchPressed),
        );
        this.observe();
    };

    private refresh(): void {
        this.observer.disconnect();
        const interaction = this.interaction;

        if (!interaction) {
            return;
        }

        const level = interaction.level();
        const roll = interaction.text && level === 'expressive';

        if (level === 'none' || (!interaction.press && !roll)) {
            this.clear();
            this.observe();
            return;
        }

        const host = this.host;
        host.dataset.otusMotionLevel = level;
        host.classList.add(interaction.hostClass);
        host.classList.toggle('t-motion-roll', roll);
        host.classList.toggle('t-motion-background-shift', interaction.press);
        host.classList.toggle('t-motion-label-surface', interaction.text);

        if (interaction.press) {
            this.backdrop ??= host.ownerDocument.createElement('span');
            this.backdrop.className = 't-motion-backdrop';
            this.backdrop.setAttribute('aria-hidden', 'true');
            paintSurface(host, this.backdrop);
            if (this.backdrop.parentElement !== host) {
                host.prepend(this.backdrop);
            }
        }

        host.classList.toggle('t-motion-hover', interaction.active(this.touchPressed));
        if (interaction.text) {
            this.labels.update(host, roll);
        }
        this.observe();
    }

    private clear(): void {
        this.touchPressed = false;
        if (!this.interaction || !this.host.dataset.otusMotionLevel) {
            return;
        }

        this.labels.clear();
        this.backdrop?.remove();
        this.backdrop = undefined;
        this.host.classList.remove(
            this.interaction.hostClass,
            't-motion-hover',
            't-motion-roll',
            't-motion-bordered',
            't-motion-background-shift',
            't-motion-label-surface',
        );
        delete this.host.dataset.otusMotionLevel;
    }

    private observe(): void {
        this.observer.observe(this.host, {
            attributes: true,
            childList: true,
            characterData: true,
            subtree: true,
        });

        for (
            let parent = this.host.parentElement;
            parent;
            parent = parent.parentElement
        ) {
            this.observer.observe(parent, {
                attributes: true,
                attributeFilter: [
                    'data-otus-motion',
                    'data-brand',
                    'tuitheme',
                    'style',
                    'class',
                ],
            });
        }
    }
}
