// Generated from demo/src/pages/components/input-number/examples/7/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, OtusMotionDirective, TuiButton, TuiInputNumber],
    templateUrl: './components-input-number-example7.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: number | null = 1000;
    protected onStep(step: number): void {
        this.value = Math.max(0, (this.value ?? 0) + step);
    }
}
