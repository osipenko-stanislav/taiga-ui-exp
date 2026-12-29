import {AsyncPipe} from '@angular/common';
import {Input} from '@angular/core';
import {Component, inject} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {WA_IS_E2E} from '@ng-web-apis/platform';
import {TuiDataList, type TuiSizeL, type TuiSizeS} from '@taiga-ui/core';
import {delay, of} from 'rxjs';
@Component({
    imports: [AsyncPipe, TuiDataList],
    templateUrl: './components-data-list-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page extends Array {
    private readonly items = ['Foo', 'Bar', 'Baz'];
    protected readonly items$ = inject(WA_IS_E2E)
        ? of(this.items)
        : of(this.items).pipe(delay(1e3));
    protected readonly emptyContentVariants = ['Loading...', ''];
    @Input() protected emptyContent = this.emptyContentVariants[0];
    protected readonly sizeVariants: ReadonlyArray<TuiSizeL | TuiSizeS> = ['s', 'm', 'l'];
    @Input() protected size = this.sizeVariants[0]!;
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
