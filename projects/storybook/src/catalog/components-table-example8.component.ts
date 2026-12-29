import {ChangeDetectionStrategy, Component} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {TuiTable} from '@taiga-ui/addon-table';
import {TuiTextfield} from '@taiga-ui/core';
import {TuiInputChip, TuiInputNumber} from '@taiga-ui/kit';

@Component({
    imports: [
        FormsModule,
        ReactiveFormsModule,
        TuiInputChip,
        TuiInputNumber,
        TuiTable,
        TuiTextfield,
    ],
    templateUrl: './components-table-example8.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TuiTableExample8 {
    protected readonly data = [
        {
            name: 'Алексей Ильин',
            balance: 1323525,
            items: ['Ноутбук', 'Планшет'],
        },
        {
            name: 'Роман Седов',
            balance: '',
            items: ['Ноутбук'],
        },
    ];
}
