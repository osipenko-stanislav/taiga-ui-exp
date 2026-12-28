// Generated from demo/src/pages/components/input-slider/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiNumberFormat} from '@taiga-ui/core';
import {TuiInputSlider} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputSlider, TuiNumberFormat],
    templateUrl: './components-input-slider-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = 9999.9;
}
