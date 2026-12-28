// Generated from demo/src/pages/components/calendar/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiDay, TuiDayRange, TuiMonth} from '@taiga-ui/cdk';
import {TuiCalendar} from '@taiga-ui/core';
@Component({
    imports: [TuiCalendar],
    templateUrl: './components-calendar-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: TuiDayRange | null = null;
    protected firstMonth = TuiMonth.currentLocal();
    protected middleMonth = TuiMonth.currentLocal().append({month: 1});
    protected lastMonth = TuiMonth.currentLocal().append({month: 2});
    protected hoveredItem: TuiDay | null = null;
    protected onDayClick(day: TuiDay): void {
        if (!this.value?.isSingleDay) {
            this.value = new TuiDayRange(day, day);
        }
        this.value = TuiDayRange.sort(this.value.from, day);
    }
    protected onMonthChangeFirst(month: TuiMonth): void {
        this.firstMonth = month;
        this.middleMonth = month.append({month: 1});
        this.lastMonth = month.append({month: 2});
    }
    protected onMonthChangeMiddle(month: TuiMonth): void {
        this.firstMonth = month.append({month: -1});
        this.middleMonth = month;
        this.lastMonth = month.append({month: 1});
    }
    protected onMonthChangeLast(month: TuiMonth): void {
        this.firstMonth = month.append({month: -2});
        this.middleMonth = month.append({month: -1});
        this.lastMonth = month;
    }
}
