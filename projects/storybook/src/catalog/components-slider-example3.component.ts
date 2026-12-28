// Generated from demo/src/pages/components/slider/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiSlider} from '@taiga-ui/core';
@Component({
    imports: [ReactiveFormsModule, TuiSlider],
    templateUrl: './components-slider-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly labels = [0, 250, 500, 750, 1000];
    protected readonly formControl = new FormControl(250);
    protected patchValue(newValue: number): void {
        this.formControl.patchValue(newValue);
    }
}
