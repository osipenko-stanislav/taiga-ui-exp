// Generated from demo/src/pages/components/app-bar/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiPlatform} from '@taiga-ui/cdk';
import {TuiButton, TuiTitle} from '@taiga-ui/core';
import {TuiFade, TuiProgress} from '@taiga-ui/kit';
import {TuiAppBar} from '@taiga-ui/layout';
@Component({
    imports: [
        TuiAppBar,
        OtusMotionDirective,
        TuiButton,
        TuiFade,
        TuiPlatform,
        TuiProgress,
        TuiTitle,
    ],
    templateUrl: './components-app-bar-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {}
