// Generated from demo/src/pages/directives/hovered-change/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiHovered} from '@taiga-ui/cdk';
import {TuiButton} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiHovered],
    templateUrl: './directives-hovered-change-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected hovered = false;
    protected onHovered(hovered: boolean): void {
        this.hovered = hovered;
    }
}
