import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {type TuiKeySteps, TuiTitle} from '@taiga-ui/core';
import {TuiRange} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiRange, TuiTitle],
    templateUrl: './components-range-apipreview.component.html',
    styles: `
        :host {
            display: block;
            max-inline-size: 19rem;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = ['Size', 'Segments', 'KeySteps'];
    protected readonly control = new FormControl([0, 0]);
    protected readonly limitVariants: readonly number[] = [Infinity, 100, 50, 10, 5, 1];
    @Input() protected min = 0;
    @Input() protected max = 100;
    @Input() protected margin = 0;
    @Input() protected limit = Infinity;
    @Input() protected step = 1;
    @Input() protected segments = 1;
    @Input() protected thumbSize = 12;
    protected readonly keyStepsVariants: readonly TuiKeySteps[] = [
        [
            [0, 0],
            [50, 1000],
            [100, 10000],
        ],
    ];
    protected keySteps: TuiKeySteps | null = null;
    protected get disabled(): boolean {
        return this.control.disabled;
    }
    protected set disabled(value: boolean) {
        if (value) {
            this.control.disable();
            return;
        }
        this.control.enable();
    }
}
