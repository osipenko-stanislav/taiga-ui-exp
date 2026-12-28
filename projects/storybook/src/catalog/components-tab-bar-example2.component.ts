// Generated from demo/src/pages/components/tab-bar/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiTabBar} from '@taiga-ui/addon-mobile';
@Component({
    imports: [RouterLink, RouterLinkActive, TuiTabBar],
    templateUrl: './components-tab-bar-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly routes = DemoRoute;
}
