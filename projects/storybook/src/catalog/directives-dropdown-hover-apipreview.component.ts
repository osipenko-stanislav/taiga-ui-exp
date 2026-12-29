import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiButton, TuiDropdown} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiDropdown],
    templateUrl: './directives-dropdown-hover-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected readonly examples = [
        'Basic',
        'With DropdownOpen',
        'Nested',
        'With custom host',
        'Mobile',
    ];
    @Input() protected showDelay = 200;
    @Input() protected hideDelay = 500;
}
