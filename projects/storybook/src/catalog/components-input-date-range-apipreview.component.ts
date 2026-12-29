import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {TUI_FIRST_DAY, TUI_LAST_DAY, TuiDay, type TuiDayLike} from '@taiga-ui/cdk';
import {TuiDropdown, TuiInput, type TuiSizeL, type TuiSizeS} from '@taiga-ui/core';
import {
    tuiCreateDefaultDayRangePeriods,
    TuiDayRangePeriod,
    TuiInputDateRange,
} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiDropdown, TuiInput, TuiInputDateRange],
    templateUrl: './components-input-date-range-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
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
    @Input() protected listSize = this.sizeVariants[2]!;
    protected readonly items = tuiCreateDefaultDayRangePeriods();
    protected readonly longItems = Array.from({length: 20}, (_, index) => {
        const item = this.items[index % this.items.length]!;
        return new TuiDayRangePeriod(item.range, `${item} ${index + 1}`);
    });
    protected min = this.dates[0];
    protected max = this.dates[4];
    protected readonly limits = [{day: 3}, {day: 5}] as const;
    protected readonly periodListItems = [null, this.items, this.longItems];
    @Input() protected selectedPeriodList: readonly TuiDayRangePeriod[] | null = null;
    protected minLength: TuiDayLike | null = null;
    protected maxLength: TuiDayLike | null = null;
    protected readonly handler = (item: TuiDay): boolean => item.dayOfWeek() > 4;
    @Input() iconStart = '';
    @Input() invalid = false;
    @Input() cleaner = true;
    @Input() fieldSize: 's' | 'm' | 'l' = 'l';
    @Input() dropdownOpen = false;
    @Input() readonly = false;
    @Input() set disabled(value: boolean) {
        if (value) this.control.disable();
        else this.control.enable();
    }
}
