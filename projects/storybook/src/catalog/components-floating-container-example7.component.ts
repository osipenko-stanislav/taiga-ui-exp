// Generated from demo/src/pages/components/floating-container/examples/7/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiCell, TuiInput, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar} from '@taiga-ui/kit';
import {TuiFloatingContainer} from '@taiga-ui/layout';
@Component({
    imports: [
        FormsModule,
        TuiAvatar,
        OtusMotionDirective,
        TuiButton,
        TuiCell,
        TuiFloatingContainer,
        TuiInput,
        TuiTitle,
    ],
    templateUrl: './components-floating-container-example7.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = '';
}
