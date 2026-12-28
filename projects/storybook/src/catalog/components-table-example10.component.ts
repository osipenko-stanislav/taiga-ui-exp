// Generated from demo/src/pages/components/table/examples/10/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTable} from '@taiga-ui/addon-table';
import {TuiMapperPipe} from '@taiga-ui/cdk';
import {TuiButton, TuiExpand, TuiHint} from '@taiga-ui/core';
import {TuiChevron, TuiChip, TuiFormatNumberPipe} from '@taiga-ui/kit';
interface Item {
    firstName: string;
    lastName: string;
    role: string;
    balance: number;
}
@Component({
    imports: [
        OtusMotionDirective,
        TuiButton,
        TuiChevron,
        TuiChip,
        TuiExpand,
        TuiFormatNumberPipe,
        TuiHint,
        TuiMapperPipe,
        TuiTable,
    ],
    templateUrl: './components-table-example10.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly basicData: Item[] = [
        {
            firstName: 'Alex',
            lastName: 'Inkin',
            role: 'dev',
            balance: 1323525,
        },
        {
            firstName: 'Roman',
            lastName: 'Sedov',
            role: 'dev',
            balance: 423242,
        },
        {
            firstName: 'Andrei',
            lastName: 'Serebrennikov',
            role: 'dev',
            balance: 4223242,
        },
    ];
    protected manualOpenData: Item[] = [
        {
            firstName: 'Joe',
            lastName: 'Wilson',
            role: 'design',
            balance: 423242,
        },
        {
            firstName: 'Julia',
            lastName: 'Johnson',
            role: 'design',
            balance: 4223242,
        },
    ];
    protected readonly customContentData = [...this.basicData, ...this.manualOpenData];
    protected readonly columns = ['action', 'firstName', 'lastName', 'role', 'balance'];
    protected manualOpen = false;
    protected customOpen = false;
    public getSumBalance(people: Item[]): number {
        return people.reduce((res, item) => {
            res += item.balance;
            return res;
        }, 0);
    }
    protected manualToggle(): void {
        this.manualOpen = !this.manualOpen;
    }
    protected customToggle(): void {
        this.customOpen = !this.customOpen;
    }
}
