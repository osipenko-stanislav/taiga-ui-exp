import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiInputPhone} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiInputPhone],
    templateUrl: './components-input-phone-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected phoneMasks = [
        '+7 (###) ###-##-##',
        '+850 (####)-#############',
        '+1 ### ###-####',
    ];
    @Input() protected filler = '';
    @Input() protected phoneMask = this.phoneMasks[0]!;
    public control = new FormControl('', [Validators.required, Validators.minLength(12)]);
    public readonly examples = [
        'Basic',
        'With autocomplete',
        'Value transformer',
        'With flag',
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
}
