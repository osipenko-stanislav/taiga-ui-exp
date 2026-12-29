import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiActiveZone, TuiObscured} from '@taiga-ui/cdk';
import {TuiButton, TuiDropdown} from '@taiga-ui/core';
@Component({
    imports: [TuiActiveZone, OtusMotionDirective, TuiButton, TuiDropdown, TuiObscured],
    templateUrl: './directives-dropdown-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected readonly examples = [
        'Basic',
        'Interesting',
        'Change detection',
        'Appearance',
        'Mobile',
    ];
    @Input() protected open = false;
    protected onClick(): void {
        this.open = !this.open;
    }
    protected onObscured(obscured: boolean): void {
        if (obscured) {
            this.open = false;
        }
    }
    protected onActiveZone(active: boolean): void {
        this.open = active && this.open;
    }
}
