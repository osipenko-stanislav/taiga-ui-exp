import {Input} from '@angular/core';
import {Component, inject} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiItem} from '@taiga-ui/cdk';
import {TuiLink, type TuiSizeL} from '@taiga-ui/core';
import {TUI_BREADCRUMBS_OPTIONS, TuiBreadcrumbs} from '@taiga-ui/kit';
@Component({
    imports: [TuiBreadcrumbs, TuiItem, TuiLink],
    templateUrl: './components-breadcrumbs-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Example {
    private readonly options = inject(TUI_BREADCRUMBS_OPTIONS);
    protected readonly examples = ['Basic', 'Overflow'];
    protected readonly items = [
        'Item 1',
        'Item 2',
        'Item 3',
        'Item 4',
        'Item 5',
        'Item 6',
        'Item 7',
        'Item 8',
    ];
    protected readonly sizeVariants: readonly TuiSizeL[] = ['m', 'l'];
    @Input() protected size = this.options.size;
    @Input() protected itemsLimit = this.options.itemsLimit;
}
