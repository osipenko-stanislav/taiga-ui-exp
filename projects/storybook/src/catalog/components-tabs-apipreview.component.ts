import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {type TuiSizeL} from '@taiga-ui/core';
import {TuiTabs} from '@taiga-ui/kit';
@Component({
    imports: [TuiTabs],
    templateUrl: './components-tabs-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = [
        'Basic',
        'TabsWithMore',
        'Complex',
        'Stepper',
        'Closing',
        'Vertical',
        'Styles',
    ];
    protected buttons = ['Button 1', 'Button 2', 'Button 3', 'Button 4'];
    protected readonly moreContentVariants = ['', 'And more'];
    @Input() protected moreContent = this.moreContentVariants[0]!;
    protected underline = true;
    @Input() protected activeItemIndex = 0;
    @Input() protected itemsLimit = 999;
    protected sizes: readonly TuiSizeL[] = ['m', 'l'];
    @Input() protected size = this.sizes[1]!;
}
