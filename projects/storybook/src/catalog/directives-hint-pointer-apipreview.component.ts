// Generated from demo/src/pages/directives/hint-pointer/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiHint} from '@taiga-ui/core';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [TuiDemo, TuiHint],
    templateUrl: './directives-hint-pointer-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected showDelay = 0;
    protected hideDelay = 0;
}
