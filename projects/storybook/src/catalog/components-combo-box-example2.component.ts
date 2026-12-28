// Generated from demo/src/pages/components/combo-box/examples/2/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiChevron, TuiComboBox, TuiDataListWrapper} from '@taiga-ui/kit';
@Component({
    imports: [JsonPipe, ReactiveFormsModule, TuiChevron, TuiComboBox, TuiDataListWrapper],
    templateUrl: './components-combo-box-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items = [
        'Medical Expenses',
        'Education',
        'Travel',
        'Home Repair',
        'Car',
    ];
    protected control = new FormControl<string | null>(null);
}
