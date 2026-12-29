import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiCell, type TuiCellOptions, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar} from '@taiga-ui/kit';
@Component({
    imports: [TuiAvatar, TuiCell, TuiTitle],
    templateUrl: './components-cell-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Example {
    protected sizes = ['l', 'm', 's'] as const;
    @Input() protected size: TuiCellOptions['size'] = this.sizes[0];
    protected heights = ['normal', 'compact', 'spacious'] as const;
    @Input() protected height: TuiCellOptions['height'] = this.heights[0];
    protected readonly examples = [
        'Basic',
        'Label',
        'Left side',
        'Right side',
        'Long content',
        'Actions',
        'Combinations',
        'Connected',
        'Disabled state',
        'Stretch',
        'Responsive',
    ];
}
