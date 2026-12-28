// Generated from demo/src/pages/components/segmented/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {type IsActiveMatchOptions, RouterLink, RouterLinkActive} from '@angular/router';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiButton, TuiIcon} from '@taiga-ui/core';
import {TuiSegmented} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        RouterLink,
        RouterLinkActive,
        OtusMotionDirective,
        TuiButton,
        TuiIcon,
        TuiSegmented,
    ],
    templateUrl: './components-segmented-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected selected = 'a';
    protected readonly options: IsActiveMatchOptions = {
        matrixParams: 'exact',
        queryParams: 'exact',
        paths: 'exact',
        fragment: 'exact',
    };
    protected readonly routes = DemoRoute;
}
