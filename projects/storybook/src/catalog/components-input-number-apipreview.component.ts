// Generated from demo/src/pages/components/input-number/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {type TuiRawLoaderContent} from '@taiga-ui/addon-doc';
import {TuiNumberFormat} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [ReactiveFormsModule, TuiDemo, TuiInputNumber, TuiNumberFormat],
    templateUrl: './components-input-number-apipreview.component.html',
    encapsulation,
    changeDetection,
})
export default class PageComponent {
    protected readonly routes = DemoRoute;
    protected readonly control = new FormControl(null, Validators.required);
    protected readonly maxVariants: readonly number[] = [
        Number.MAX_SAFE_INTEGER,
        Infinity,
        10,
        500,
    ];
    protected readonly minVariants: readonly number[] = [
        Number.MIN_SAFE_INTEGER,
        -Infinity,
        -500,
        5,
        25,
    ];
    protected min = this.minVariants[0]!;
    protected max = this.maxVariants[0]!;
    protected step = 0;
    protected prefix = '';
    protected postfix = '';
    protected quantum = 0;
}
