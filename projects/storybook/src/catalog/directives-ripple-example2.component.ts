// Generated from demo/src/pages/directives/ripple/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiRipple} from '@taiga-ui/addon-mobile';
import {TuiButton} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiRipple],
    templateUrl: './directives-ripple-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {}
