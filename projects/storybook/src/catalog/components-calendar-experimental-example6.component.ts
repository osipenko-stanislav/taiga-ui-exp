// Generated from demo/src/pages/components/calendar-experimental/examples/6/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiBottomSheet, TuiSheetDialog} from '@taiga-ui/addon-mobile';
import {TuiAnimated, TuiDay, type TuiDayRange} from '@taiga-ui/cdk';
import {TuiButton, TuiDialog} from '@taiga-ui/core';
import {TuiCalendar} from '@taiga-ui/experimental';
import {TuiChip, tuiCreateDefaultDayRangePeriods} from '@taiga-ui/kit';
import {TuiAppBar, TuiFloatingContainer, TuiItemGroup} from '@taiga-ui/layout';
@Component({
    imports: [
        TuiAnimated,
        TuiAppBar,
        TuiBottomSheet,
        OtusMotionDirective,
        TuiButton,
        TuiCalendar,
        TuiChip,
        TuiDialog,
        TuiFloatingContainer,
        TuiItemGroup,
        TuiSheetDialog,
    ],
    templateUrl: './components-calendar-experimental-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly today = TuiDay.currentLocal();
    protected readonly sheet = signal(false);
    protected readonly dialog = signal(false);
    protected readonly day = signal<TuiDay | null>(null);
    protected readonly range = signal<TuiDayRange | null>(null);
    protected readonly items = tuiCreateDefaultDayRangePeriods();
}
