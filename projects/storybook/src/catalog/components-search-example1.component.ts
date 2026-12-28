// Generated from demo/src/pages/components/search/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormArray, FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiInput} from '@taiga-ui/core';
import {TuiItemsWithMore} from '@taiga-ui/kit';
import {TuiSearch} from '@taiga-ui/layout';
@Component({
    imports: [
        JsonPipe,
        ReactiveFormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiInput,
        TuiItemsWithMore,
        TuiSearch,
    ],
    templateUrl: './components-search-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly filters = new FormArray(
        Array.from({length: 5}, () => new FormControl()),
    );
    protected readonly form = new FormGroup({filters: this.filters});
}
