import {Injectable, signal} from '@angular/core';

import {type OtusMotionLevel} from './motion-level';

@Injectable({providedIn: 'root'})
export class TuiStorybookButtonMotion {
    private readonly motionMode = signal<'none' | 'otus-brand' | 'otus-core'>(
        'otus-core',
    );

    public readonly mode = this.motionMode.asReadonly();

    public setLevel(level: OtusMotionLevel): void {
        if (level === 'none') {
            this.motionMode.set('none');

            return;
        }

        this.motionMode.set(level === 'expressive' ? 'otus-brand' : 'otus-core');
    }
}
