import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {type TuiContext} from '@taiga-ui/cdk';
import {
    type TuiKeySteps,
    TuiLoader,
    TuiNumberFormat,
    TuiTextfield,
    TuiTitle,
} from '@taiga-ui/core';
import {TuiInputRange} from '@taiga-ui/kit';
import {PolymorpheusComponent, type PolymorpheusContent} from '@taiga-ui/polymorpheus';
@Component({
    imports: [
        ReactiveFormsModule,
        TuiInputRange,
        TuiNumberFormat,
        TuiTextfield,
        TuiTitle,
    ],
    templateUrl: './components-input-range-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected readonly control = new FormControl([0, 10]);
    public readonly examples = [
        'Override number format',
        'Affixes',
        'Visual segments + labels for ticks',
        'Custom value content',
        'KeySteps',
        'Quantum',
        'Using negative values with hidden minus sign',
    ];
    protected readonly suffixVariants = [
        ['$', '$'],
        ['€', '€'],
        [' ₽', ' ₽'],
        ['%', '%'],
        [' kg', ' kg'],
    ];
    protected keyStepsVariants: readonly TuiKeySteps[] = [
        [
            [0, 0],
            [50, 1000],
            [100, 10000],
        ],
    ];
    protected readonly contentVariants: Array<
        readonly [
            PolymorpheusContent<TuiContext<number>>,
            PolymorpheusContent<TuiContext<number>>,
        ]
    > = [
        ['', ''],
        ['START', 'END'],
        [
            ({$implicit: val}: TuiContext<number>) =>
                val === this.max ? 'MAX' : `${val}`,
            ({$implicit: val}: TuiContext<number>) =>
                val === this.max ? 'MAX' : `${val}`,
        ],
        [
            ({$implicit: val}: TuiContext<number>) =>
                val === this.min ? 'MIN' : `${val}`,
            ({$implicit: val}: TuiContext<number>) =>
                val === this.min ? 'MIN' : `${val}`,
        ],
        [
            ({$implicit: val}: TuiContext<number>) => (val === 5 ? 'FIVE' : `${val}`),
            ({$implicit: val}: TuiContext<number>) => (val === 5 ? 'FIVE' : `${val}`),
        ],
        ['', new PolymorpheusComponent(TuiLoader)],
    ];
    @Input() protected min = 0;
    @Input() protected max = 100;
    @Input() protected step = 1;
    @Input() protected segments = 1;
    protected prefix: [string, string] | null = null;
    protected postfix: [string, string] | null = null;
    @Input() protected quantum = 0;
    protected keySteps: TuiKeySteps | null = null;
    protected content = this.contentVariants[0]!;
    @Input() protected thumbSize = 12;
    @Input() invalid = false;
    @Input() readonly = false;
    @Input() set disabled(value: boolean) {
        if (value) this.control.disable();
        else this.control.enable();
    }
    @Input() fieldSize: 's' | 'm' | 'l' = 'l';
}
