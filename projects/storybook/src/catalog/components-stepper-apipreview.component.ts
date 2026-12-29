import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {type TuiOrientation, type TuiSizeL, type TuiSizeS} from '@taiga-ui/core';
import {TuiStepper} from '@taiga-ui/kit';
@Component({
    imports: [TuiStepper],
    templateUrl: './components-stepper-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    @Input() protected activeItemIndex = 0;
    protected readonly examples = [
        'Basic',
        'Vertical',
        'Vertical autoscroll',
        'Vertical connected',
    ];
    protected readonly orientationVariants: readonly TuiOrientation[] = [
        'horizontal',
        'vertical',
    ];
    @Input() protected orientation = this.orientationVariants[0]!;
    protected readonly sizeVariants: ReadonlyArray<TuiSizeL | TuiSizeS> = ['s', 'm', 'l'];
    @Input() protected size = this.sizeVariants[1]!;
    protected readonly iconVariants = [
        '',
        '@otus.outline.clock-lined',
        '@otus.outline.heart-lined',
    ];
    @Input() protected icon = this.iconVariants[0]!;
    protected readonly stateVariants = ['normal', 'pass', 'error'] as const;
    @Input() protected state: 'error' | 'normal' | 'pass' = this.stateVariants[0];
}
