// Generated from demo/src/pages/components/input-slider/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiInputSlider} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, OtusMotionDirective, TuiButton, TuiInputSlider],
    templateUrl: './components-input-slider-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly max = 100;
    protected readonly min = 0;
    protected readonly step = 20;
    protected value = 20;
    protected increase(): void {
        this.value = Math.min(this.value + this.step, this.max);
    }
    protected decrease(): void {
        this.value = Math.max(this.value - this.step, this.min);
    }
}
