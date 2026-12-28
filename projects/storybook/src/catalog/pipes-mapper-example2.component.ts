// Generated from demo/src/pages/pipes/mapper/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiMapper, TuiMapperPipe} from '@taiga-ui/cdk';
@Component({
    imports: [TuiMapperPipe],
    templateUrl: './pipes-mapper-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected numbers = [1, 2, 3, 4, 5] as const;
    protected readonly mapper: TuiMapper<[readonly number[], number], number[]> = (
        numbers,
        multiplier,
    ) => numbers.map((number) => number * multiplier);
}
