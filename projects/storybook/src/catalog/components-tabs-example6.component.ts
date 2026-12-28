// Generated from demo/src/pages/components/tabs/examples/6/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiTabs} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, RouterLink, RouterLinkActive, TuiTabs],
    templateUrl: './components-tabs-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly routes = DemoRoute;
}
