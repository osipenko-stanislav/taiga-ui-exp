import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiIcon, TuiInput} from '@taiga-ui/core';
import {TuiTooltip} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiIcon, TuiInput, TuiTooltip],
    templateUrl: './components-input-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = [
        'Basic',
        'States',
        'Dropdown',
        'InputPassword',
        'Custom cleaner',
        'Mask',
        'Long label',
    ];
    @Input() protected value = '';
    @Input() protected filler = '';
    @Input() iconEnd = '';
    @Input() iconStart = '';
    @Input() invalid = false;
    @Input() cleaner = true;
    @Input() fieldSize: 's' | 'm' | 'l' = 'l';
    @Input() disabled = false;
    @Input() readonly = false;
}
