// Generated from demo/src/pages/components/input-date/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TUI_FIRST_DAY, TUI_LAST_DAY, TuiDay} from '@taiga-ui/cdk';
import {TuiDropdown} from '@taiga-ui/core';
import {TuiInputDate} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [ReactiveFormsModule, TuiDemo, TuiDropdown, TuiInputDate],
    templateUrl: './components-input-date-apipreview.component.html',
    changeDetection,
})
export default class Example {
    protected readonly examples = [
        'Basic',
        'Calendar customization',
        'Custom dropdown',
        'Validation',
        'Value transformer',
        'Format',
        'Mobile',
        'Limits',
        'Datalist',
    ];
    protected readonly control = new FormControl();
    protected readonly routes = DemoRoute;
    protected readonly dates = [
        TUI_FIRST_DAY,
        TuiDay.currentLocal(),
        TuiDay.currentLocal().append({year: 1, month: 1}),
        TuiDay.currentLocal().append({year: -1, month: -1}),
        TUI_LAST_DAY,
    ] as const;
    protected min = this.dates[0];
    protected max = this.dates[4];
    protected readonly handler = (item: TuiDay): boolean => item.dayOfWeek() > 4;
}
