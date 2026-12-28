// Generated from demo/src/pages/components/input-slider/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component, computed, type Signal, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {type TuiContext} from '@taiga-ui/cdk';
import {type TuiKeySteps, TuiNumberFormat, TuiTitle} from '@taiga-ui/core';
import {TuiInputSlider} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [ReactiveFormsModule, TuiDemo, TuiInputSlider, TuiNumberFormat, TuiTitle],
    templateUrl: './components-input-slider-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected readonly routes = DemoRoute;
    protected readonly control = new FormControl(0);
    protected readonly min = signal(0);
    protected readonly max = signal(100);
    protected prefix = '';
    protected postfix = '';
    protected quantum = 0;
    protected segments: number[] | number = 1;
    protected step = 1;
    protected keySteps: TuiKeySteps | null = null;
    protected thumbSize = 12;
    protected readonly segmentsVariants = [1, 5, 3, [0.2, 0.5], [0.1, 0.3]];
    protected readonly keyStepsVariants: Signal<readonly TuiKeySteps[]> = computed(() => [
        [
            [0, this.min()],
            [50, 0.1 * this.max()],
            [100, this.max()],
        ],
    ]);
    protected readonly textfieldContentVariants = computed(() => [
        '',
        'TOP SECRET',
        ({$implicit: val}: TuiContext<number>) => (val === this.max() ? 'MAX' : val),
        ({$implicit: val}: TuiContext<number>) => (val === this.min() ? 'MIN' : val),
        ({$implicit: val}: TuiContext<number>) => (val === 5 ? 'FIVE' : val),
    ]);
    protected readonly examples = [
        'Textfield customization',
        'InputNumber customization',
        'Slider customization',
        'KeySteps',
        'Quantum',
    ];
}
