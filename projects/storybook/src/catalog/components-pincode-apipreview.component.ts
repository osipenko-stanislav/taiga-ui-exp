import {Input} from '@angular/core';
import {Component, signal} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiPincode} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiPincode],
    templateUrl: './components-pincode-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected readonly examples = [
        'Basic',
        'Dots',
        'Fast loading',
        'Long loading',
        'Desktop',
        'Mobile',
    ];
    @Input() protected length = 4;
    protected readonly invalidVariants = [true, false] as const;
    protected readonly typeVariants = ['text', 'password'] as const;
    protected readonly invalid = signal<boolean | null>(null);
    protected readonly type = signal<'password' | 'text'>('text');
    protected readonly control = new FormControl('');
    protected onFinished(): void {
        setTimeout(() => {
            this.invalid.set(null);
            this.control.reset('');
        }, 1500);
    }
    protected isConfirmed: unknown;
}
