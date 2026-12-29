import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiDropdown} from '@taiga-ui/core';
@Component({
    imports: [TuiDropdown],
    templateUrl: './directives-dropdown-context-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {}
