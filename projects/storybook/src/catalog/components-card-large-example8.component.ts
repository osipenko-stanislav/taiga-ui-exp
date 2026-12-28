// Generated from demo/src/pages/components/card-large/examples/8/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiCell, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar} from '@taiga-ui/kit';
import {TuiCardLarge} from '@taiga-ui/layout';
@Component({
    imports: [TuiAvatar, OtusMotionDirective, TuiButton, TuiCardLarge, TuiCell, TuiTitle],
    templateUrl: './components-card-large-example8.component.html',
    styles: ':host { display: flex; flex-direction: column; gap: 2rem }',
    encapsulation,
    changeDetection,
})
export default class Example {}
