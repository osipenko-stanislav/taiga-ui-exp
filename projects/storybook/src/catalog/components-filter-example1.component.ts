// Generated from demo/src/pages/components/filter/examples/1/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiBooleanHandler} from '@taiga-ui/cdk';
import {TuiFilter} from '@taiga-ui/kit';
@Component({
    imports: [JsonPipe, ReactiveFormsModule, TuiFilter],
    templateUrl: './components-filter-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly form = new FormGroup({filters: new FormControl(['Food'])});
    protected readonly items = [
        'News',
        'Food',
        'Clothes',
        'Popular',
        'Goods',
        'Furniture',
        'Tech',
        'Building materials',
    ];
    protected disabledItemHandler: TuiBooleanHandler<string> = (item) => item.length < 7;
}
