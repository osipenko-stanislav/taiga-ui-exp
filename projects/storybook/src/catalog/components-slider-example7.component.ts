// Generated from demo/src/pages/components/slider/examples/7/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, ViewEncapsulation} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiButton, TuiDropdown, TuiSlider} from '@taiga-ui/core';
@Component({
    imports: [FormsModule, OtusMotionDirective, TuiButton, TuiDropdown, TuiSlider],
    templateUrl: './components-slider-example7.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection,
})
export default class Example {
    protected value = 80;
}
