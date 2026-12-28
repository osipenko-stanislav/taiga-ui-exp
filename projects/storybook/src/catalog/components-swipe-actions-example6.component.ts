// Generated from demo/src/pages/components/swipe-actions/examples/6/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAmountPipe} from '@taiga-ui/addon-commerce';
import {TuiSwipeActions, TuiSwipeActionsOnboarding} from '@taiga-ui/addon-mobile';
import {TuiButton, TuiCell, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar} from '@taiga-ui/kit';
import {TuiCardLarge} from '@taiga-ui/layout';
@Component({
    imports: [
        FormsModule,
        TuiAmountPipe,
        TuiAvatar,
        OtusMotionDirective,
        TuiButton,
        TuiCardLarge,
        TuiCell,
        TuiSwipeActions,
        TuiSwipeActionsOnboarding,
        TuiTitle,
    ],
    templateUrl: './components-swipe-actions-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly onboarding = signal(false);
}
