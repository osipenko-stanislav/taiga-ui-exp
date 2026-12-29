import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {encapsulation} from '../example/compat';
import {TuiInputChip} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiInputChip],
    templateUrl: './components-input-chip-apipreview.component.html',
    encapsulation,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected readonly control = new FormControl();
    @Input() protected unique = true;
    @Input() protected separator = ',';
    protected readonly examples = [
        'Basic',
        'Chips',
        'Disabled items',
        'MultiSelect',
        'Customization',
        'Mask',
        'Direction',
        'Mobile',
        'Table',
        'Virtual scroll',
        'Stringify',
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
