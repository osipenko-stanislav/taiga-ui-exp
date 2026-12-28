// Generated from demo/src/pages/components/input-date-range/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TUI_FIRST_DAY, TUI_LAST_DAY, TuiDay, type TuiDayLike} from '@taiga-ui/cdk';
import {TuiDropdown, TuiInput, type TuiSizeL, type TuiSizeS} from '@taiga-ui/core';
import {
    tuiCreateDefaultDayRangePeriods,
    TuiDayRangePeriod,
    TuiInputDateRange,
} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [ReactiveFormsModule, TuiDemo, TuiDropdown, TuiInput, TuiInputDateRange],
    templateUrl: './components-input-date-range-apipreview.component.html',
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl();
    public readonly examples = [
        'Basic',
        'DataList',
        'Validation',
        'Value transformer',
        'Format',
        'Mobile',
        'Limits',
    ];
    protected readonly dates = [
        TUI_FIRST_DAY,
        TuiDay.currentLocal(),
        TuiDay.currentLocal().append({year: 1, month: 1}),
        TuiDay.currentLocal().append({year: -1, month: -1}),
        TUI_LAST_DAY,
    ] as const;
    protected readonly sizeVariants: ReadonlyArray<TuiSizeL | TuiSizeS> = ['s', 'm', 'l'];
    protected listSize = this.sizeVariants[2]!;
    protected readonly items = tuiCreateDefaultDayRangePeriods();
    protected readonly longItems = Array.from({length: 20}, (_, index) => {
        const item = this.items[index % this.items.length]!;
        return new TuiDayRangePeriod(item.range, `${item} ${index + 1}`);
    });
    protected min = this.dates[0];
    protected max = this.dates[4];
    protected readonly limits = [{day: 3}, {day: 5}] as const;
    protected readonly periodListItems = [null, this.items, this.longItems];
    protected selectedPeriodList: readonly TuiDayRangePeriod[] | null = null;
    protected minLength: TuiDayLike | null = null;
    protected maxLength: TuiDayLike | null = null;
    protected readonly handler = (item: TuiDay): boolean => item.dayOfWeek() > 4;
}
