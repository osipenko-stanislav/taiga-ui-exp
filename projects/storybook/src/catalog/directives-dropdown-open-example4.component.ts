// Generated from demo/src/pages/directives/dropdown-open/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiDataList, TuiDropdown, TuiIcon} from '@taiga-ui/core';
import {TuiButtonSelect, TuiChevron, TuiMultiSelect} from '@taiga-ui/kit';
@Component({
    imports: [
        ReactiveFormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiButtonSelect,
        TuiChevron,
        TuiDataList,
        TuiDropdown,
        TuiIcon,
        TuiMultiSelect,
    ],
    templateUrl: './directives-dropdown-open-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly form = new FormGroup({
        control: new FormControl<string[]>([], {nonNullable: true}),
    });
    protected open = false;
    protected readonly items = ['Drafts', 'In Progress', 'Completed'];
    protected get length(): number {
        return this.value.length || 0;
    }
    protected get text(): string {
        switch (this.length) {
            case 0:
                return 'Select';
            case 1:
                return this.value[0] ?? '';
            default:
                return `${this.length} selected`;
        }
    }
    private get value(): readonly string[] {
        return this.form.get('control')?.value || [];
    }
}
