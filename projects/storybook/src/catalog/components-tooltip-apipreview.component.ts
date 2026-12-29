import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiIcon, type TuiSizeS} from '@taiga-ui/core';
import {TuiTooltip} from '@taiga-ui/kit';
@Component({
    imports: [TuiIcon, TuiTooltip],
    templateUrl: './components-tooltip-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = [
        'Basic',
        'Custom host',
        'Repeating template',
        'Options',
        'Visibility',
    ];
    protected readonly sizeVariants: readonly TuiSizeS[] = ['s', 'm'];
    @Input() protected size: TuiSizeS = 'm';
    protected content = 'Tooltip text';
}
