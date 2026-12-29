import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {TUI_FIRST_DAY, TUI_LAST_DAY, TuiDay} from '@taiga-ui/cdk';
import {TuiDropdown} from '@taiga-ui/core';
import {TuiInputChip, TuiInputDate, TuiInputDateMulti} from '@taiga-ui/kit';
@Component({
    imports: [
        ReactiveFormsModule,
        TuiDropdown,
        TuiInputChip,
        TuiInputDate,
        TuiInputDateMulti,
    ],
    templateUrl: './components-input-date-multi-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Example {
    protected readonly control = new FormControl();
    public readonly examples = [
        'Basic',
        'Chip',
        'Disabled items',
        'Format',
        'customization',
        'Value transformer',
    ];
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
