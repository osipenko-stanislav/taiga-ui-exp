import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiInputCard} from '@taiga-ui/addon-commerce';
@Component({
    imports: [FormsModule, ReactiveFormsModule, TuiInputCard],
    templateUrl: './components-input-card-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    @Input() protected card = '';
    protected readonly examples = ['Form', 'Card'];
    @Input() iconEnd = '';
    @Input() iconStart = '';
    @Input() invalid = false;
    @Input() cleaner = true;
    @Input() fieldSize: 's' | 'm' | 'l' = 'l';
    @Input() disabled = false;
    @Input() readonly = false;
    protected bin: unknown;
}
