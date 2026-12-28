import {DestroyRef, ElementRef, inject, Injectable} from '@angular/core';

import {type OtusMotionSetting, resolveMotionLevel} from './motion';
import {isEngaged, MotionSurface} from './motion-surface';

@Injectable()
export class OtusButtonMotionRuntime {
    private readonly button = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    private readonly surface = inject(MotionSurface);

    constructor() {
        inject(DestroyRef).onDestroy(() => {
            this.button.removeAttribute('data-button-motion');
            this.button.classList.remove('t-motion-reduced');
        });
    }

    update(
        level: OtusMotionSetting,
        reduced: boolean,
        loading: boolean,
        local?: OtusMotionSetting,
    ): void {
        this.button.classList.toggle('t-motion-reduced', reduced);
        this.surface.update({
            hostClass: 't-motion-button',
            press: true,
            text: !this.button.hasAttribute('tuiIconButton'),
            active: () => !loading && this.active(),
            level: () => {
                const value = resolveMotionLevel(level, reduced, local, this.button);
                if (value === 'none') {
                    this.button.removeAttribute('data-button-motion');
                } else {
                    this.button.dataset.buttonMotion =
                        value === 'expressive' ? 'otus-brand' : 'otus-core';
                }
                return value;
            },
        });
    }

    private active(): boolean {
        const button = this.button;
        if (button.matches(':disabled, [aria-disabled="true"]')) {
            return false;
        }
        const state = button.getAttribute('data-state');
        if (state) {
            return state === 'hover' || state === 'active';
        }
        const focus = button.getAttribute('data-focus');

        return isEngaged(button, focus === null ? undefined : focus === 'true');
    }
}
