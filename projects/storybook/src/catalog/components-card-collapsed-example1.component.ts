// Generated from demo/src/pages/components/card-collapsed/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTable} from '@taiga-ui/addon-table';
import {TuiButton, TuiExpand, TuiIcon, TuiLink, TuiTitle} from '@taiga-ui/core';
import {TuiBadge, TuiChevron} from '@taiga-ui/kit';
import {TuiCard, TuiHeader} from '@taiga-ui/layout';
@Component({
    imports: [
        TuiBadge,
        OtusMotionDirective,
        TuiButton,
        TuiCard,
        TuiChevron,
        TuiExpand,
        TuiHeader,
        TuiIcon,
        TuiLink,
        TuiTable,
        TuiTitle,
    ],
    templateUrl: './components-card-collapsed-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    public readonly collapsed = signal(true);
}
