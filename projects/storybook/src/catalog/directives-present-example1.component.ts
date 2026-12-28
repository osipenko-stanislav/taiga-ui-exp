// Generated from demo/src/pages/directives/present/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiHovered} from '@taiga-ui/cdk';
import {TuiBadge, TuiPresent} from '@taiga-ui/kit';
@Component({
    imports: [TuiBadge, TuiHovered, TuiPresent],
    templateUrl: './directives-present-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected counterCSS = 0;
    protected counterIf = 0;
    protected hovered = false;
    protected onHovered(hovered: boolean): void {
        this.hovered = hovered;
    }
    protected onCSS(visible: boolean): void {
        this.counterCSS += visible ? 1 : -1;
    }
    protected onIf(visible: boolean): void {
        this.counterIf += visible ? 1 : -1;
    }
}
