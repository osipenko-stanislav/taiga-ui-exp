import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {type TuiSizeXXS} from '@taiga-ui/core';
import {TuiChip} from '@taiga-ui/kit';
@Component({
    selector: 'example-chip',
    imports: [TuiChip],
    templateUrl: './components-chip-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Example {
    protected readonly examples = [
        'Basic',
        'Sizes and content',
        'Interactive',
        'Use cases',
        'Auto color',
        'Fade in complex designs',
    ];
    protected readonly sizes: readonly TuiSizeXXS[] = ['xxs', 'xs', 's', 'm'];
    @Input() protected size = this.sizes[2]!;
    @Input() appearance = 'primary';
    @Input() iconEnd = '';
    @Input() iconStart = '';
}
