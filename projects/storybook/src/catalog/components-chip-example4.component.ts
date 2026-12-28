// Generated from demo/src/pages/components/chip/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAmountPipe} from '@taiga-ui/addon-commerce';
import {TuiButton} from '@taiga-ui/core';
import {TuiBadgedContent, TuiBadgeNotification, TuiChip, TuiFade} from '@taiga-ui/kit';
@Component({
    imports: [
        TuiAmountPipe,
        TuiBadgedContent,
        TuiBadgeNotification,
        OtusMotionDirective,
        TuiButton,
        TuiChip,
        TuiFade,
    ],
    templateUrl: './components-chip-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected selected = false;
}
