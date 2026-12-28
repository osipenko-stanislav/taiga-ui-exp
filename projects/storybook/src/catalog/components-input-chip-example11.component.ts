// Generated from demo/src/pages/components/input-chip/examples/11/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDataList, TuiTextfield} from '@taiga-ui/core';
import {TuiChevron, TuiInputChip, TuiMultiSelect} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        TuiChevron,
        TuiDataList,
        TuiInputChip,
        TuiMultiSelect,
        TuiTextfield,
    ],
    templateUrl: './components-input-chip-example11.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: string[] = [];
    protected items = [
        {nickname: 'a.inkin', name: 'Alex Inkin'},
        {nickname: 'r.sedov', name: 'Roman Sedov'},
    ];
    protected readonly stringify = (value: string): string =>
        this.items.find((item) => item.nickname === value)?.name ?? '';
}
