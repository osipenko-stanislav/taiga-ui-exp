// Generated from demo/src/pages/components/input-chip/examples/9/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTable} from '@taiga-ui/addon-table';
import {TuiSelectLike} from '@taiga-ui/core';
import {
    TuiChevron,
    TuiDataListWrapper,
    TuiInputChip,
    TuiMultiSelect,
} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        ReactiveFormsModule,
        TuiChevron,
        TuiDataListWrapper,
        TuiInputChip,
        TuiMultiSelect,
        TuiSelectLike,
        TuiTable,
    ],
    templateUrl: './components-input-chip-example9.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items: string[] = inject('Pythons' as any);
    protected readonly multiControl = new FormControl(null, {
        validators: Validators.required,
    });
    protected readonly multiControl2 = new FormControl(null, {
        validators: Validators.required,
    });
}
