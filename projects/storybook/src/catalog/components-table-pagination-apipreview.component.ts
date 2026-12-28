// Generated from demo/src/pages/components/table-pagination/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiTablePagination, type TuiTablePaginationEvent} from '@taiga-ui/addon-table';
@Component({
    imports: [TuiDemo, TuiTablePagination],
    templateUrl: './components-table-pagination-apipreview.component.html',
    encapsulation,
    changeDetection,
})
export default class Page {
    protected readonly examples = [
        'Usage',
        'Custom size-option content',
        'Toggle pages label',
    ];
    protected readonly itemsVariants = [
        [10, 20, 50, 100],
        [10, 100, 500],
    ];
    protected total = 1000;
    protected page = 5;
    protected items = this.itemsVariants[0]!;
    protected size = this.items[0]!;
    protected update({page, size}: TuiTablePaginationEvent): void {
        this.page = page;
        this.size = size;
    }
    protected totalChange(total: number): void {
        this.total = total;
        this.size = Math.min(this.size, Math.max(total, 1));
    }
}
