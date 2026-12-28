// Generated from demo/src/pages/components/input-year/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputYear} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputYear],
    templateUrl: './components-input-year-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: number | null = null;
}
