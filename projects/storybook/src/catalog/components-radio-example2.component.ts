// Generated from demo/src/pages/components/radio/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiLabel, TuiRadio} from '@taiga-ui/core';
interface TestValue {
    test: string;
}
@Component({
    imports: [FormsModule, OtusMotionDirective, TuiButton, TuiLabel, TuiRadio],
    templateUrl: './components-radio-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: TestValue | null = null;
    protected identityMatcher = (a: TestValue, b: TestValue): boolean =>
        a?.test === b?.test;
}
