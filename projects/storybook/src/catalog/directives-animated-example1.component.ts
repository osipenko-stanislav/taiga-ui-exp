// Generated from demo/src/pages/directives/animated/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAnimated} from '@taiga-ui/cdk';
import {TuiAppearance, TuiButton} from '@taiga-ui/core';
@Component({
    imports: [FormsModule, TuiAnimated, TuiAppearance, OtusMotionDirective, TuiButton],
    templateUrl: './directives-animated-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected isOpen = false;
}
