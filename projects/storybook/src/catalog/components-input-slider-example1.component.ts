// Generated from demo/src/pages/components/input-slider/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon} from '@taiga-ui/core';
import {TuiInputSlider, TuiTooltip} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiIcon, TuiInputSlider, TuiTooltip],
    templateUrl: './components-input-slider-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = 42;
}
