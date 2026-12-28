// Generated from demo/src/pages/directives/fluid-typography/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiFluidTypography} from '@taiga-ui/kit';
const WORDS = ['Rock', 'Paper', 'Scissor'];
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiFluidTypography],
    templateUrl: './directives-fluid-typography-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected text = 'There is some text in here';
    protected randomize(): void {
        this.text = Array.from(
            {length: Math.ceil(10 * Math.random())},
            () => WORDS[Math.floor(Math.random() * WORDS.length)],
        ).join(', ');
    }
}
