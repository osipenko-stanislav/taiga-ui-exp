// Generated from demo/src/pages/components/block-details/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {WA_IS_MOBILE} from '@ng-web-apis/platform';
import {TuiAmountPipe} from '@taiga-ui/addon-commerce';
import {TuiResponsiveDialog} from '@taiga-ui/addon-mobile';
import {TuiButton, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar} from '@taiga-ui/kit';
import {TuiBlockDetails} from '@taiga-ui/layout';
@Component({
    imports: [
        TuiAmountPipe,
        TuiAvatar,
        TuiBlockDetails,
        OtusMotionDirective,
        TuiButton,
        TuiResponsiveDialog,
        TuiTitle,
    ],
    templateUrl: './components-block-details-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly isMobile = inject(WA_IS_MOBILE);
    protected open = false;
}
