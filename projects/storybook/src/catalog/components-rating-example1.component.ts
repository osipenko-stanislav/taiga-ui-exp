// Generated from demo/src/pages/components/rating/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiRating} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiRating],
    templateUrl: './components-rating-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = 0;
}
