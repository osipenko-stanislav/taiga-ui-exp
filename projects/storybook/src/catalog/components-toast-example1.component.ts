// Generated from demo/src/pages/components/toast/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiPlatform} from '@taiga-ui/cdk';
import {TuiButton, TuiButtonX} from '@taiga-ui/core';
import {TuiAvatar, TuiBadge, TuiShrinkWrap, TuiToast} from '@taiga-ui/kit';
@Component({
    imports: [
        TuiAvatar,
        TuiBadge,
        OtusMotionDirective,
        TuiButton,
        TuiButtonX,
        TuiPlatform,
        TuiShrinkWrap,
        TuiToast,
    ],
    templateUrl: './components-toast-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly platforms = ['web', 'ios'] as const;
}
