// Generated from demo/src/pages/pipes/filter-by-input/examples/1/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiFilterByInputPipe, TuiInput, TuiLabel} from '@taiga-ui/core';
import {TuiDataListWrapper} from '@taiga-ui/kit';
@Component({
    imports: [
        ReactiveFormsModule,
        TuiDataListWrapper,
        TuiFilterByInputPipe,
        TuiInput,
        TuiLabel,
    ],
    templateUrl: './pipes-filter-by-input-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items = inject<readonly string[]>('Pythons' as any);
    protected readonly form = new FormGroup({user: new FormControl('')});
}
