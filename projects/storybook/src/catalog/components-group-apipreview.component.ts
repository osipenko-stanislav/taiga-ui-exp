import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiButton, TuiGroup, type TuiOrientation, type TuiSizeL} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiGroup],
    templateUrl: './components-group-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    @Input() protected rounded = true;
    @Input() protected collapsed = false;
    protected readonly examples = [
        'Inputs',
        'ButtonGroup',
        'Vertical group',
        'Directive',
    ];
    protected readonly orientationVariants: readonly TuiOrientation[] = [
        'horizontal',
        'vertical',
    ];
    @Input() protected orientation = this.orientationVariants[0]!;
    protected readonly sizeVariants: readonly TuiSizeL[] = ['m', 'l'];
    @Input() protected size = this.sizeVariants[1]!;
}
