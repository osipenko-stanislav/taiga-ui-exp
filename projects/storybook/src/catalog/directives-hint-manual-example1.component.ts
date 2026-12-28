// Generated from demo/src/pages/directives/hint-manual/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {changeDetection} from '../example/compat';
import {TuiButton, TuiHint, TuiLink} from '@taiga-ui/core';
@Component({
    imports: [RouterLink, OtusMotionDirective, TuiButton, TuiHint, TuiLink],
    templateUrl: './directives-hint-manual-example1.component.html',
    changeDetection,
})
export default class Example {
    protected hintShown = false;
    protected toggleHint(): void {
        this.hintShown = !this.hintShown;
    }
}
