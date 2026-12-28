// Generated from demo/src/pages/components/table/examples/8/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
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
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly data = [
        {
            name: 'Alex Inkin',
            balance: 1323525,
            items: ['Wallet', 'Phone'],
        },
        {
            name: 'Roman Sedov',
            balance: '',
            items: ['Wallet'],
        },
    ];
}
