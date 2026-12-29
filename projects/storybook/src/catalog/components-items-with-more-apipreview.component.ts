import {Input} from '@angular/core';
import {Component, inject} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiChip, TuiItemsWithMore} from '@taiga-ui/kit';
@Component({
    imports: [TuiChip, TuiItemsWithMore],
    templateUrl: './components-items-with-more-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = ['Basic', 'Dropdown', 'Side', 'Multiline', 'Cell'];
    protected readonly items = inject<readonly string[]>('Pythons' as any);
    protected readonly requiredVariants = [-1, 2, 4];
    protected readonly itemsLimitVariants = [Infinity, 4, 2];
    protected readonly linesLimitVariants = [1, 2, Infinity];
    protected readonly sideVariants = ['start', 'end'] as const;
    @Input() protected side: 'end' | 'start' = this.sideVariants[1];
    @Input() protected required = this.requiredVariants[0]!;
    @Input() protected itemsLimit = this.itemsLimitVariants[0]!;
    @Input() protected linesLimit = this.linesLimitVariants[0]!;
}
