// Generated from demo/src/pages/components/table-pagination/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTablePagination, type TuiTablePaginationEvent} from '@taiga-ui/addon-table';
@Component({
    imports: [TuiTablePagination],
    templateUrl: './components-table-pagination-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected page = 3;
    protected size = 10;
    protected onPagination({page, size}: TuiTablePaginationEvent): void {
        this.page = page;
        this.size = size;
    }
}
