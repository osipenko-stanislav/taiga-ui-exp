// Generated from demo/src/pages/components/input-year/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TUI_FIRST_DAY, TUI_LAST_DAY} from '@taiga-ui/cdk';
import {TuiDropdown} from '@taiga-ui/core';
import {TuiInputYear} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [FormsModule, ReactiveFormsModule, TuiDemo, TuiDropdown, TuiInputYear],
    templateUrl: './components-input-year-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected readonly examples = ['Basic', 'Limits', 'Transformer'];
    protected readonly value = new FormControl<number | null>(null);
    protected readonly minVariants = [TUI_FIRST_DAY.year, 2019, 2007];
    protected readonly maxVariants = [TUI_LAST_DAY.year, 2020, 2023];
    protected min = this.minVariants[0]!;
    protected max = this.maxVariants[0]!;
    protected readonly routes = DemoRoute;
    public control = new FormControl<number | null>(null, Validators.required);
    protected readonly handler = (year: number): boolean => year % 3 === 0;
}
