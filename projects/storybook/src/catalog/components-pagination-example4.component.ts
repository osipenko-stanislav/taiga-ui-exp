// Generated from demo/src/pages/components/pagination/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiPagination} from '@taiga-ui/kit';
@Component({
    imports: [TuiPagination],
    templateUrl: './components-pagination-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
}
