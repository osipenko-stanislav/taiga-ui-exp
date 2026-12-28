// Generated from demo/src/pages/components/range/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiRange} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiRange],
    templateUrl: './components-range-example1.component.html',
    styles: ':host { display: flex; flex-direction: column; }',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = [40, 60];
}
