// Generated from demo/src/pages/components/app-bar/examples/6/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiPlatform} from '@taiga-ui/cdk';
import {TUI_LIQUID_GLASS, TuiButton, TuiTitle} from '@taiga-ui/core';
import {TuiProgressBar} from '@taiga-ui/kit';
import {TuiAppBar} from '@taiga-ui/layout';
@Component({
    imports: [
        TuiAppBar,
        OtusMotionDirective,
        TuiButton,
        TuiPlatform,
        TuiProgressBar,
        TuiTitle,
    ],
    templateUrl: './components-app-bar-example6.component.html',
    encapsulation,
    changeDetection,
    providers: [{provide: TUI_LIQUID_GLASS, useValue: true}],
})
export default class Example {}
