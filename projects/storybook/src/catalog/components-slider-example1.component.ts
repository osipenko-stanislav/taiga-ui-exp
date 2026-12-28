// Generated from demo/src/pages/components/slider/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiSlider} from '@taiga-ui/core';
@Component({
    imports: [ReactiveFormsModule, TuiSlider],
    templateUrl: './components-slider-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly formControl = new FormControl(60);
}
