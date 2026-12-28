// Generated from demo/src/pages/components/input-date/examples/6/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDay} from '@taiga-ui/cdk';
import {tuiDateFormatProvider} from '@taiga-ui/core';
import {TuiInputDate} from '@taiga-ui/kit';
@Component({
    selector: 'example-5',
    imports: [FormsModule, ReactiveFormsModule, TuiInputDate],
    templateUrl: './components-input-date-example6.component.html',
    encapsulation,
    changeDetection,
    providers: [tuiDateFormatProvider({mode: 'mm/dd/yyyy', separator: '/'})],
})
export default class Example {
    protected value = new TuiDay(2017, 0, 15);
}
