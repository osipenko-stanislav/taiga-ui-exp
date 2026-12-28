// Generated from demo/src/pages/directives/dropdown-selection/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton, TuiDropdown} from '@taiga-ui/core';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [OtusMotionDirective, TuiButton, TuiDemo, TuiDropdown],
    templateUrl: './directives-dropdown-selection-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected positionVariants = ['selection', 'word', 'tag'] as const;
    protected position: 'selection' | 'tag' | 'word' = this.positionVariants[0];
}
