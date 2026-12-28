// Generated from demo/src/pages/components/push/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton, TuiIcon, TuiTitle} from '@taiga-ui/core';
import {TuiPush} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiDemo, TuiIcon, TuiPush, TuiTitle],
    templateUrl: './components-push-apipreview.component.html',
    encapsulation,
    changeDetection,
})
export default class Page {
    protected readonly examples = ['Basic', 'Service', 'Directive'];
    protected heading = '';
    protected type = '';
    protected lines = 2;
    protected readonly timestampVars = ['', 'A moment ago', 123456789];
    protected timestamp = this.timestampVars[0]!;
    protected readonly routes = DemoRoute;
}
