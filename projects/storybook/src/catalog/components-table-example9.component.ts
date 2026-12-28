// Generated from demo/src/pages/components/table/examples/9/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTable} from '@taiga-ui/addon-table';
import {TuiDay} from '@taiga-ui/cdk';
import {TuiButton} from '@taiga-ui/core';
import {TuiChevron} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiChevron, TuiTable],
    templateUrl: './components-table-example9.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly state: Record<number, boolean> = {};
    protected readonly data = [
        {
            dob: new TuiDay(1947, 6, 30),
            name: 'John Matrix',
            children: [
                {
                    dob: new TuiDay(1975, 6, 15),
                    name: 'Jenny Matrix',
                },
            ],
        },
        {
            dob: new TuiDay(1946, 6, 4),
            name: 'John Rambo',
            children: [],
        },
        {
            dob: new TuiDay(1955, 2, 19),
            name: 'John McClane',
            children: [
                {
                    dob: new TuiDay(1982, 7, 10),
                    name: 'Lucy McClane',
                },
                {
                    dob: new TuiDay(1985, 3, 5),
                    name: 'Jack McClane',
                },
            ],
        },
    ] as const;
}
