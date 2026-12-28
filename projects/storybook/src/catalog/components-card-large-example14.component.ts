// Generated from demo/src/pages/components/card-large/examples/14/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAnimated, TuiAutoFocus} from '@taiga-ui/cdk';
import {TuiButton, TuiPopup, TuiTitle} from '@taiga-ui/core';
import {TuiRating, TuiTextarea} from '@taiga-ui/kit';
import {TuiCardLarge} from '@taiga-ui/layout';
@Component({
    imports: [
        FormsModule,
        TuiAnimated,
        TuiAutoFocus,
        OtusMotionDirective,
        TuiButton,
        TuiCardLarge,
        TuiPopup,
        TuiRating,
        TuiTextarea,
        TuiTitle,
    ],
    templateUrl: './components-card-large-example14.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly step = signal(0);
    protected rating = 0;
    protected comment = '';
    protected close(): void {
        this.rating = 0;
        this.comment = '';
        this.step.set(0);
    }
}
