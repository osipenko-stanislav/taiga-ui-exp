// Generated from demo/src/pages/directives/truncate/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTruncate} from '@taiga-ui/cdk';
import {TuiCell, TuiHint, TuiIcon, TuiTitle} from '@taiga-ui/core';
import {TuiBadge} from '@taiga-ui/kit';
import {TuiCard} from '@taiga-ui/layout';
@Component({
    imports: [
        FormsModule,
        ReactiveFormsModule,
        TuiBadge,
        TuiCard,
        TuiCell,
        TuiHint,
        TuiIcon,
        TuiTitle,
        TuiTruncate,
    ],
    templateUrl: './directives-truncate-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {}
