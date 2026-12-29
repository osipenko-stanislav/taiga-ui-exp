import {
    afterRenderEffect,
    computed,
    Directive,
    Injector,
    ElementRef,
    inject,
    input,
    type Signal,
} from '@angular/core';
import {TuiButton} from '@taiga-ui/core';
import {TuiButtonLoading, TuiTabsDirective} from '@taiga-ui/kit';

import {OtusTabsMotionAdapter} from './tabs-motion';
import {OtusButtonMotionRuntime} from './button-motion';
import {MotionSurface, isEngaged} from './motion-surface';
import {attachMotionEffect, type OtusMotionEffect} from './motion-effects';
import {type OtusMotionOptions} from './effect-animation';
import {resolveMotionLevel, OtusMotionService, type OtusMotionSetting} from './motion';

@Directive({
    selector: '[otusMotion], [tuiButton], [tuiIconButton]',
    providers: [OtusButtonMotionRuntime, OtusTabsMotionAdapter, MotionSurface],
})
export class OtusMotionDirective {
    private readonly parent = inject(OtusMotionDirective, {
        optional: true,
        skipSelf: true,
    });
    private readonly context: Signal<OtusMotionSetting | undefined> = computed(
        () => this.otusMotion() || this.parent?.context(),
    );

    readonly otusMotion = input<OtusMotionSetting | '' | null>();

    readonly otusMotionEffect = input<OtusMotionEffect>();

    readonly otusMotionOptions = input<OtusMotionOptions>();
    readonly otusMotionReplay = input<number>();

    constructor() {
        const injector = inject(Injector);
        const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
        const button = inject(TuiButton, {self: true, optional: true});
        const motion = inject(OtusMotionService);
        const tabs = inject(TuiTabsDirective, {self: true, optional: true});
        const loader = inject(TuiButtonLoading, {self: true, optional: true});
        let replay: (() => void) | undefined;
        let surface: MotionSurface | undefined;

        afterRenderEffect((onCleanup) => {
            const effect = this.otusMotionEffect();
            if (!button && !tabs && !effect) {
                surface?.update(undefined);
                return;
            }

            const global = motion.level();
            const reduced = motion.prefersReducedMotion();
            const local = this.context();

            if (button) {
                injector
                    .get(OtusButtonMotionRuntime)
                    .update(global, reduced, Boolean(loader?.loading()), local);
                return;
            }

            if (tabs) {
                tabs.activeItemIndex();
                injector
                    .get(OtusTabsMotionAdapter)
                    .update(() => resolveMotionLevel(global, reduced, local, host));
                return;
            }

            if (
                effect &&
                effect !== 'press' &&
                effect !== 'text' &&
                effect !== 'text-reveal'
            ) {
                surface?.update(undefined);
                const options = this.otusMotionOptions() ?? {};
                let binding: ReturnType<typeof attachMotionEffect> | undefined;
                let current: OtusMotionSetting | undefined;
                const refresh = (): void => {
                    const level = resolveMotionLevel(global, reduced, local, host);
                    if (current === level) return;
                    current = level;
                    binding?.destroy();
                    binding =
                        level === 'none'
                            ? undefined
                            : attachMotionEffect(host, effect, level, options);
                    replay = binding?.play;
                };
                refresh();
                const observer = new MutationObserver(refresh);
                if (!local && !reduced) {
                    for (let el: HTMLElement | null = host; el; el = el.parentElement) {
                        observer.observe(el, {
                            attributes: true,
                            attributeFilter: ['data-otus-motion'],
                        });
                    }
                }
                onCleanup(() => {
                    observer.disconnect();
                    binding?.destroy();
                    replay = undefined;
                });
                return;
            }

            surface ??= injector.get(MotionSurface);
            surface.update({
                hostClass: `t-motion-${effect}`,
                press: effect === 'press',
                text: effect === 'text' || effect === 'text-reveal',
                active: (touchPressed) =>
                    !host.matches(':disabled, [aria-disabled="true"]') &&
                    (isEngaged(host) || (effect === 'press' && touchPressed)),
                level: () => resolveMotionLevel(global, reduced, local, host),
            });
        });
        let lastReplay: number | undefined;
        let initialized = false;
        afterRenderEffect(() => {
            const value = this.otusMotionReplay();
            if (initialized && value !== lastReplay) replay?.();
            initialized = true;
            lastReplay = value;
        });
    }
}
