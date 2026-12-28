// Generated from demo/src/pages/directives/hint-manual/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton, TuiHint} from '@taiga-ui/core';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [OtusMotionDirective, TuiButton, TuiDemo, TuiHint],
    templateUrl: './directives-hint-manual-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected show = false;
    protected sayHi(): void {
        console.info('Hi all!');
    }
}
