// Generated from demo/src/pages/components/stepper/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {type TuiOrientation, type TuiSizeL, type TuiSizeS} from '@taiga-ui/core';
import {TuiStepper} from '@taiga-ui/kit';
@Component({
    imports: [TuiDemo, TuiStepper],
    templateUrl: './components-stepper-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected activeItemIndex = 0;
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
    protected orientation = this.orientationVariants[0]!;
    protected readonly sizeVariants: ReadonlyArray<TuiSizeL | TuiSizeS> = ['s', 'm', 'l'];
    protected size = this.sizeVariants[1]!;
    protected readonly iconVariants = [
        '',
        '@otus.outline.clock-lined',
        '@otus.outline.heart-lined',
    ];
    protected icon = this.iconVariants[0]!;
    protected readonly stateVariants = ['normal', 'pass', 'error'] as const;
    protected state: 'error' | 'normal' | 'pass' = this.stateVariants[0];
}
