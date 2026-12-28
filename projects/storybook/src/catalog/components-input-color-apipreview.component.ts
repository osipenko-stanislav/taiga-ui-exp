// Generated from demo/src/pages/components/input-color/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component, inject} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TUI_INPUT_COLOR_OPTIONS, TuiInputColor} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [ReactiveFormsModule, TuiDemo, TuiInputColor],
    templateUrl: './components-input-color-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected readonly control = new FormControl();
    protected readonly options = inject(TUI_INPUT_COLOR_OPTIONS);
    protected readonly examples = ['Basic', 'Opacity'];
    protected readonly aligns = ['start', 'end'] as const;
    protected align = this.options.align;
    protected readonly formats = ['hex', 'hexa'] as const;
    protected format = this.options.format;
}
