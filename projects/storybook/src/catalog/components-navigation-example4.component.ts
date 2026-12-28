// Generated from demo/src/pages/components/navigation/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiPortals, TuiPortalService, tuiProvide, TuiVCR} from '@taiga-ui/cdk';
import {TuiButton, TuiPopupService, TuiTitle} from '@taiga-ui/core';
import {TuiChevron, TuiFade} from '@taiga-ui/kit';
import {
    TuiCardLarge,
    TuiHeader,
    tuiLayoutIconsProvider,
    TuiNavigation,
} from '@taiga-ui/layout';
@Component({
    imports: [
        OtusMotionDirective,
        TuiButton,
        TuiCardLarge,
        TuiChevron,
        TuiFade,
        TuiHeader,
        TuiNavigation,
        TuiTitle,
        TuiVCR,
    ],
    templateUrl: './components-navigation-example4.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiLayoutIconsProvider({grid: '@otus.outline.align-justify-lined'}),
        // Ignore portal related code, it is only here to position drawer inside the example block
        TuiPopupService,
        tuiProvide(TuiPortalService, TuiPopupService),
    ],
})
export default class Example extends TuiPortals {
    protected open = true;
}
