import {ChangeDetectionStrategy, Component} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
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
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TuiTableExample10 {
    protected readonly basicData: Item[] = [
        {
            firstName: 'Алексей',
            lastName: 'Ильин',
            role: 'Разработка',
            balance: 1323525,
        },
        {
            firstName: 'Роман',
            lastName: 'Седов',
            role: 'Разработка',
            balance: 423242,
        },
        {
            firstName: 'Андрей',
            lastName: 'Серебренников',
            role: 'Разработка',
            balance: 4223242,
        },
    ];

    protected manualOpenData: Item[] = [
        {
            firstName: 'Ян',
            lastName: 'Чен',
            role: 'Дизайн',
            balance: 423242,
        },
        {
            firstName: 'Мария',
            lastName: 'Коваль',
            role: 'Дизайн',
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
