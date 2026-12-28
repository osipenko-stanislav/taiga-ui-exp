// Generated from demo/src/pages/components/rating/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiContext} from '@taiga-ui/cdk';
import {TuiButton} from '@taiga-ui/core';
import {TuiRating} from '@taiga-ui/kit';
import {type PolymorpheusContent} from '@taiga-ui/polymorpheus';
@Component({
    imports: [FormsModule, OtusMotionDirective, TuiButton, TuiRating],
    templateUrl: './components-rating-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = 0;
    protected readonly icon: PolymorpheusContent<TuiContext<number>> = ({$implicit}) => {
        switch ($implicit) {
            case 1:
                return '@otus.outline.face-frown-lined';
            case 2:
                return '@otus.outline.face-neutral-lined';
            default:
                return '@otus.outline.face-smile-lined';
        }
    };
}
