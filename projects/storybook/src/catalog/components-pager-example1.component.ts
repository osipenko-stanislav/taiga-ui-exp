// Generated from demo/src/pages/components/pager/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiPager} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiPager],
    templateUrl: './components-pager-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected count = 10;
    protected index = 0;
    protected prev(): void {
        this.index = Math.max(this.index - 1, 0);
    }
    protected next(): void {
        this.index = Math.min(this.index + 1, this.count - 1);
    }
}
