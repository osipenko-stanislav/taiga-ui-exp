import {DOCUMENT} from '@angular/common';
import {
    DestroyRef,
    type EnvironmentProviders,
    inject,
    Injectable,
    InjectionToken,
    makeEnvironmentProviders,
    signal,
} from '@angular/core';

import {OTUS_UI_CONFIG} from './configuration';

export type OtusMotionLevel = 'minimal' | 'medium' | 'expressive';
export type OtusMotionSetting = OtusMotionLevel | 'none';
const INITIAL_LEVEL = new InjectionToken<OtusMotionSetting>('OTUS_MOTION_LEVEL');

export function resolveMotionLevel(
    global: OtusMotionSetting,
    reduced: boolean,
    local: OtusMotionSetting | undefined,
    host: HTMLElement,
): OtusMotionSetting {
    if (reduced) {
        return 'none';
    }

    if (local) {
        return local;
    }

    // Existing theme roots (including Storybook) predate the Angular context.
    const scope = host.closest('[data-otus-motion]')?.getAttribute('data-otus-motion');

    switch (scope) {
        case 'minimal':
        case 'medium':
        case 'expressive':
        case 'none':
            return scope;
        default:
            return global;
    }
}

@Injectable({providedIn: 'root'})
export class OtusMotionService {
    private readonly preference = inject(DOCUMENT).defaultView?.matchMedia?.(
        '(prefers-reduced-motion: reduce)',
    );
    private readonly reduced = signal(Boolean(this.preference?.matches));
    private readonly levelSignal = signal(
        inject(INITIAL_LEVEL, {optional: true}) ??
            inject(OTUS_UI_CONFIG).motion ??
            'minimal',
    );

    readonly level = this.levelSignal.asReadonly();
    readonly prefersReducedMotion = this.reduced.asReadonly();

    constructor() {
        const update = (event: MediaQueryListEvent): void =>
            this.reduced.set(event.matches);

        this.preference?.addEventListener('change', update);
        inject(DestroyRef).onDestroy(() =>
            this.preference?.removeEventListener('change', update),
        );
    }

    setLevel(level: OtusMotionSetting): void {
        this.levelSignal.set(level);
    }
}

export function provideOtusMotion(
    config: OtusMotionSetting | {readonly level: OtusMotionSetting} = 'minimal',
): EnvironmentProviders {
    return makeEnvironmentProviders([
        {
            provide: INITIAL_LEVEL,
            useValue: typeof config === 'string' ? config : config.level,
        },
    ]);
}
