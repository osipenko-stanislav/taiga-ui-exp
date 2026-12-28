// Generated from demo/src/pages/directives/auto-focus/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAutoFocus} from '@taiga-ui/cdk';
import {TuiButton, TuiInput} from '@taiga-ui/core';
@Component({
    imports: [FormsModule, TuiAutoFocus, OtusMotionDirective, TuiButton, TuiInput],
    templateUrl: './directives-auto-focus-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected showInput = false;
    protected model = 'Focused after its appearance';
    protected onClick(): void {
        this.showInput = true;
    }
}
