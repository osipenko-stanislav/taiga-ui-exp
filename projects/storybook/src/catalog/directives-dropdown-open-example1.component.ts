// Generated from demo/src/pages/directives/dropdown-open/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiDataList, TuiDropdown} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiDataList, TuiDropdown],
    templateUrl: './directives-dropdown-open-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items = ['Edit', 'Download', 'Rename', 'Delete'];
    protected open = false;
    protected onClick(): void {
        this.open = false;
    }
}
