// Generated from demo/src/pages/components/stepper/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiStepper} from '@taiga-ui/kit';
@Component({
    imports: [TuiStepper],
    templateUrl: './components-stepper-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly steps = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
}
