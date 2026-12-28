// Generated from demo/src/pages/components/data-list/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {WA_IS_E2E} from '@ng-web-apis/platform';
import {TuiDataList, type TuiSizeL, type TuiSizeS} from '@taiga-ui/core';
import {delay, of} from 'rxjs';
@Component({
    imports: [TuiDataList, TuiDemo],
    templateUrl: './components-data-list-apipreview.component.html',
    changeDetection,
})
export default class Page extends Array {
    private readonly items = ['Foo', 'Bar', 'Baz'];
    protected readonly items$ = inject(WA_IS_E2E)
        ? of(this.items)
        : of(this.items).pipe(delay(1e3));
    protected readonly emptyContentVariants = ['Loading...', ''];
    protected emptyContent = this.emptyContentVariants[0];
    protected readonly sizeVariants: ReadonlyArray<TuiSizeL | TuiSizeS> = ['s', 'm', 'l'];
    protected size = this.sizeVariants[0]!;
    protected readonly examples = [
        'Links',
        'Submenu',
        'Form control',
        'Custom list',
        'Complex',
        'Options with long text',
    ];
    constructor() {
        super();
    }
}
