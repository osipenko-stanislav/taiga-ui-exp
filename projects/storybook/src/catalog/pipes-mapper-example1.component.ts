// Generated from demo/src/pages/pipes/mapper/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiMapperPipe} from '@taiga-ui/cdk';
@Component({
    imports: [TuiMapperPipe],
    templateUrl: './pipes-mapper-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly mapper = (amount: number, currencySymbol: string): string =>
        `Total: ${amount} ${currencySymbol}`;
}
