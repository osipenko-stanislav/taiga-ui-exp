// Generated from demo/src/pages/components/slider/examples/5/index.ts. Edit the demo source instead.
import {DecimalPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiKeySteps, TuiSlider} from '@taiga-ui/core';
@Component({
    imports: [DecimalPipe, ReactiveFormsModule, TuiSlider],
    templateUrl: './components-slider-example5.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly labels = ['5 000', '100 000', '300 000', '1 000 000'];
    protected readonly formControl = new FormControl(720000);
    protected readonly segments = this.labels.length - 1;
    protected readonly steps = this.segments * 10;
    protected readonly keySteps: TuiKeySteps = [
        [0, 5000],
        [100 / 3, 100000],
        [(100 / 3) * 2, 300000],
        [100, 1000000],
    ];
}
