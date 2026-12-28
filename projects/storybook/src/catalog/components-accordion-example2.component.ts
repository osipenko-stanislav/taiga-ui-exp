// Generated from demo/src/pages/components/accordion/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {KeyValuePipe} from '@angular/common';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAmountPipe} from '@taiga-ui/addon-commerce';
import {TuiButton, TuiCell, TuiTitle} from '@taiga-ui/core';
import {TuiAccordion, TuiAvatar} from '@taiga-ui/kit';
interface Operation {
    title: string;
    subtitle?: string;
    sum?: number;
    time?: string;
}
@Component({
    imports: [
        KeyValuePipe,
        TuiAccordion,
        TuiAmountPipe,
        TuiAvatar,
        OtusMotionDirective,
        TuiButton,
        TuiCell,
        TuiTitle,
    ],
    templateUrl: './components-accordion-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly operations = {
        Today: [],
        Yesterday: [
            {
                title: 'Cashback',
                subtitle: 'Pot of gold',
                sum: 237,
                time: '19:32',
            },
            {title: 'Failed to load'},
        ],
        'January 6, 2021': [
            {
                title: 'Salary',
                subtitle: 'Account number ••••237',
                sum: 43256,
                time: '11:02',
            },
            {
                title: 'Shaman Hat',
                subtitle: 'Insurrection Apparel',
                sum: -99,
                time: '09:11',
            },
            {
                title: 'Shaman Makeup',
                subtitle: 'Insurrection Apparel',
                sum: -75,
                time: '09:11',
            },
        ],
    };
    protected getIcon(operation: Operation): string {
        if (!operation.sum) {
            return '@otus.outline.alert-triangle-lined';
        }
        return operation.sum > 0
            ? '@otus.outline.thumbs-up-lined'
            : '@otus.outline.thumbs-down-lined';
    }
    protected sum(operations: readonly Operation[]): number {
        return operations.reduce((acc, {sum}) => acc + (sum || 0), 0);
    }
    protected orderBy(): number {
        return 0;
    }
}
