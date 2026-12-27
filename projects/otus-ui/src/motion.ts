import {computed, inject, Injectable, signal} from '@angular/core';

import {OTUS_UI_CONFIG} from './configuration';

export type OtusMotionLevel = 'minimal' | 'medium' | 'expressive' | 'none';

@Injectable({providedIn: 'root'})
export class OtusMotionService {
    private readonly config = inject(OTUS_UI_CONFIG);
    private readonly levelSignal = signal<OtusMotionLevel>(this.config.motion ?? 'minimal');

    readonly level = computed(() => this.levelSignal());

    setLevel(level: OtusMotionLevel): void {
        this.levelSignal.set(level);
    }
}

export function provideOtusMotion(level: OtusMotionLevel = 'minimal') {
    return {provide: OTUS_UI_CONFIG, useValue: {motion: level}};
}
