import {ChangeDetectionStrategy, Component} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {TuiTable} from '@taiga-ui/addon-table';
import {TuiDay} from '@taiga-ui/cdk';
import {TuiButton} from '@taiga-ui/core';
import {TuiChevron} from '@taiga-ui/kit';

@Component({
    imports: [OtusMotionDirective, TuiButton, TuiChevron, TuiTable],
    templateUrl: './components-table-example9.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TuiTableExample9 {
    protected readonly state: Record<number, boolean> = {};
    protected readonly data = [
        {
            dob: new TuiDay(2026, 4, 27),
            name: 'Проект по статистике',
            children: [
                {
                    dob: new TuiDay(2026, 4, 15),
                    name: 'Исходные данные',
                },
            ],
        },
        {
            dob: new TuiDay(2026, 4, 28),
            name: 'Экзамен',
            children: [],
        },
        {
            dob: new TuiDay(2026, 4, 30),
            name: 'Курсовая работа',
            children: [
                {
                    dob: new TuiDay(2026, 4, 10),
                    name: 'План исследования',
                },
                {
                    dob: new TuiDay(2026, 4, 26),
                    name: 'Отчёт',
                },
            ],
        },
    ] as const;
}
