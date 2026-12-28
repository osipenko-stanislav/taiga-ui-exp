// Generated from demo/src/pages/components/counter/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiCounter} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiCounter],
    templateUrl: './components-counter-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = 0;
}
