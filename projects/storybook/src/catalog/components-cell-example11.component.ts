// Generated from demo/src/pages/components/cell/examples/11/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiCell, TuiCellResponsive, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar, TuiFade, TuiSwitch} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        TuiAvatar,
        OtusMotionDirective,
        TuiButton,
        TuiCell,
        TuiCellResponsive,
        TuiFade,
        TuiSwitch,
        TuiTitle,
    ],
    templateUrl: './components-cell-example11.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly value = signal(false);
}
