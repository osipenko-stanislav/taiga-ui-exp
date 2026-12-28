// Generated from demo/src/pages/directives/hint/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiHint} from '@taiga-ui/core';
import {TuiAutoColorPipe, TuiAvatar} from '@taiga-ui/kit';
@Component({
    imports: [TuiAutoColorPipe, TuiAvatar, OtusMotionDirective, TuiButton, TuiHint],
    templateUrl: './directives-hint-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly counter = signal(1);
    protected onClick(): void {
        this.counter.update((n) => n + 1);
    }
}
