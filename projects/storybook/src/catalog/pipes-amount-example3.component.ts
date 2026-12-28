// Generated from demo/src/pages/pipes/amount/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiAmountOptionsProvider, TuiAmountPipe} from '@taiga-ui/addon-commerce';
@Component({
    imports: [TuiAmountPipe],
    templateUrl: './pipes-amount-example3.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiAmountOptionsProvider({
            sign: 'always',
            currency: 'USD',
            currencyAlign: 'start',
        }),
    ],
})
export default class Example {}
