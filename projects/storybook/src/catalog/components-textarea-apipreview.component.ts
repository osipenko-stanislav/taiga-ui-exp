// Generated from demo/src/pages/components/textarea/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component, inject} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TUI_TEXTAREA_OPTIONS, TuiTextarea} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [ReactiveFormsModule, TuiDemo, TuiTextarea],
    templateUrl: './components-textarea-apipreview.component.html',
    encapsulation,
    changeDetection,
})
export default class PageComponent {
    protected readonly options = inject(TUI_TEXTAREA_OPTIONS);
    protected readonly examples = ['Basic', 'Limit', 'Custom highlight', 'Icons'];
    protected readonly control = new FormControl(null);
    protected min = this.options.min;
    protected max = this.options.max;
}
