import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiButton, TuiDropdown, TuiInput} from '@taiga-ui/core';
@Component({
    imports: [FormsModule, OtusMotionDirective, TuiButton, TuiDropdown, TuiInput],
    templateUrl: './directives-dropdown-open-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    @Input() protected open = false;
    protected input = '';
    protected enabledVariants = [true, 'getter this.input.length > 2'];
    protected enabledSelected = this.enabledVariants[0]!;
    protected readonly contentVariants = ['Template', 'Custom string'];
    @Input() protected content = this.contentVariants[0]!;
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
