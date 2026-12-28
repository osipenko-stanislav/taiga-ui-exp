// Generated from demo/src/pages/components/stepper/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiConnected, TuiStepper} from '@taiga-ui/kit';
@Component({
    imports: [TuiConnected, TuiStepper],
    templateUrl: './components-stepper-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly steps = [
        'Start Up',
        'Cash In',
        'Sell out this huge amount that you have been saving up for many years of hard work',
        'Bro Down',
    ];
}
