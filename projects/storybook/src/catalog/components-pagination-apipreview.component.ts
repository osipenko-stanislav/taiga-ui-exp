import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiPagination} from '@taiga-ui/kit';
@Component({
    imports: [TuiPagination],
    templateUrl: './components-pagination-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    @Input() protected focusable = true;
    @Input() protected index = 0;
    @Input() protected length = 8;
    protected readonly sizeVariants = ['m', 'l'] as const;
    protected size = this.sizeVariants[1];
    @Input() protected activePadding = 1;
    @Input() protected sidePadding = 1;
    protected readonly examples = [
        'Basic',
        'Visible pages around active',
        'Visible edge pages',
        'Custom',
    ];
}
