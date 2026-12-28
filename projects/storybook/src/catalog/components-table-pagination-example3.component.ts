// Generated from demo/src/pages/components/table-pagination/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {
    TuiTablePagination,
    tuiTablePaginationOptionsProvider,
} from '@taiga-ui/addon-table';
@Component({
    imports: [TuiTablePagination],
    templateUrl: './components-table-pagination-example3.component.html',
    encapsulation,
    changeDetection,
    providers: [tuiTablePaginationOptionsProvider({showPages: false})],
})
export default class Example {
    protected total = 350;
    protected sizeOptions = [10, 50, 100, this.total];
}
