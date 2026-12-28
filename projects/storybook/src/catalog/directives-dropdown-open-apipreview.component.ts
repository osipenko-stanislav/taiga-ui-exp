// Generated from demo/src/pages/directives/dropdown-open/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton, TuiDropdown, TuiInput} from '@taiga-ui/core';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [
        FormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiDemo,
        TuiDropdown,
        TuiInput,
    ],
    templateUrl: './directives-dropdown-open-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected open = false;
    protected input = '';
    protected enabledVariants = [true, 'getter this.input.length > 2'];
    protected enabledSelected = this.enabledVariants[0]!;
    protected readonly contentVariants = ['Template', 'Custom string'];
    protected content = this.contentVariants[0]!;
    protected readonly examples = [
        'Menu',
        'With custom host',
        'With link',
        'Complex example',
        'Custom positioning',
    ];
    protected get template(): boolean {
        return this.content === 'Template';
    }
    protected get enabled(): boolean {
        return this.enabledSelected === true || this.input.length > 2;
    }
    protected onInput(input: string): void {
        this.input = input;
        this.open = this.enabled;
    }
    protected onClick(): void {
        this.open = false;
    }
}
