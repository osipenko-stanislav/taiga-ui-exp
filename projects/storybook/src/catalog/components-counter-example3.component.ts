// Generated from demo/src/pages/components/counter/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTitle} from '@taiga-ui/core';
import {TuiCounter} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiCounter, TuiTitle],
    templateUrl: './components-counter-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly step = 1000;
    protected value = 9000;
}
