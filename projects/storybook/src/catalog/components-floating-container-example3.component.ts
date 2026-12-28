// Generated from demo/src/pages/components/floating-container/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiCell, TuiIcon, TuiLabel, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar, TuiSwitch} from '@taiga-ui/kit';
import {TuiElasticContainer, TuiFloatingContainer, TuiSlides} from '@taiga-ui/layout';
@Component({
    imports: [
        FormsModule,
        TuiAvatar,
        OtusMotionDirective,
        TuiButton,
        TuiCell,
        TuiElasticContainer,
        TuiFloatingContainer,
        TuiIcon,
        TuiLabel,
        TuiSlides,
        TuiSwitch,
        TuiTitle,
    ],
    templateUrl: './components-floating-container-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected floating = true;
    protected additional = false;
}
