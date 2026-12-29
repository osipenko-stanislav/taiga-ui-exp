import {Input} from '@angular/core';
import {Component, inject} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {encapsulation} from '../example/compat';
import {TUI_TEXTAREA_OPTIONS, TuiTextarea} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiTextarea],
    templateUrl: './components-textarea-apipreview.component.html',
    encapsulation,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected readonly options = inject(TUI_TEXTAREA_OPTIONS);
    protected readonly examples = ['Basic', 'Limit', 'Custom highlight', 'Icons'];
    protected readonly control = new FormControl(null);
    @Input() protected min = this.options.min;
    @Input() protected max = this.options.max;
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
