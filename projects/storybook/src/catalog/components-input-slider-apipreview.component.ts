import {Input} from '@angular/core';
import {Component, computed, type Signal, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {type TuiContext} from '@taiga-ui/cdk';
import {type TuiKeySteps, TuiNumberFormat, TuiTitle} from '@taiga-ui/core';
import {TuiInputSlider} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiInputSlider, TuiNumberFormat, TuiTitle],
    templateUrl: './components-input-slider-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected readonly control = new FormControl(0);
    protected readonly min = signal(0);
    protected readonly max = signal(100);
    @Input() protected prefix = '';
    @Input() protected postfix = '';
    @Input() protected quantum = 0;
    @Input() protected segments: number[] | number = 1;
    @Input() protected step = 1;
    protected keySteps: TuiKeySteps | null = null;
    @Input() protected thumbSize = 12;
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
    @Input() iconEnd = '';
    @Input() iconStart = '';
    @Input() invalid = false;
    @Input() cleaner = true;
    @Input() fieldSize: 's' | 'm' | 'l' = 'l';
    @Input() readonly = false;
    @Input() set disabled(value: boolean) {
        if (value) this.control.disable();
        else this.control.enable();
    }
    @Input('min') set minInput(value: number) {
        this.min.set(value);
    }
    @Input('max') set maxInput(value: number) {
        this.max.set(value);
    }
}
