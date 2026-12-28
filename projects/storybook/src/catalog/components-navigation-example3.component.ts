// Generated from demo/src/pages/components/navigation/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiGroup, TuiIcon, TuiInput, TuiLink, TuiTitle} from '@taiga-ui/core';
import {TuiBadge, TuiBlock, TuiBreadcrumbs, TuiFade, TuiTabs} from '@taiga-ui/kit';
import {TuiCardLarge, TuiHeader, TuiNavigation} from '@taiga-ui/layout';
@Component({
    imports: [
        FormsModule,
        TuiBadge,
        TuiBlock,
        TuiBreadcrumbs,
        OtusMotionDirective,
        TuiButton,
        TuiCardLarge,
        TuiFade,
        TuiGroup,
        TuiHeader,
        TuiIcon,
        TuiInput,
        TuiLink,
        TuiNavigation,
        TuiTabs,
        TuiTitle,
    ],
    templateUrl: './components-navigation-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected current = 'basic';
}
