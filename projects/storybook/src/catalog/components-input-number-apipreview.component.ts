import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {encapsulation} from '../example/compat';
import {TuiNumberFormat} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiInputNumber, TuiNumberFormat],
    templateUrl: './components-input-number-apipreview.component.html',
    encapsulation,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected readonly control = new FormControl(null, Validators.required);
    protected readonly maxVariants: readonly number[] = [
        Number.MAX_SAFE_INTEGER,
        Infinity,
        10,
        500,
    ];
    protected readonly minVariants: readonly number[] = [
        Number.MIN_SAFE_INTEGER,
        -Infinity,
        -500,
        5,
        25,
    ];
    @Input() protected min = this.minVariants[0]!;
    @Input() protected max = this.maxVariants[0]!;
    @Input() protected step = 0;
    @Input() protected prefix = '';
    @Input() protected postfix = '';
    @Input() protected quantum = 0;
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
}
