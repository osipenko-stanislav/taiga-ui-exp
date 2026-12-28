// Generated from demo/src/pages/components/pager/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiIcon} from '@taiga-ui/core';
import {TuiPager} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiIcon, TuiPager],
    templateUrl: './components-pager-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected count = 8;
    protected activeIndex = 0;
    protected prev(): void {
        this.activeIndex = Math.max(this.activeIndex - 1, 0);
    }
    protected next(): void {
        this.activeIndex = Math.min(this.activeIndex + 1, this.count - 1);
    }
}
