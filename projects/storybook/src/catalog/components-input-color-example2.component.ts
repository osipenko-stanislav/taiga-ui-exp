// Generated from demo/src/pages/components/input-color/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputColor, tuiInputColorOptionsProvider} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputColor],
    templateUrl: './components-input-color-example2.component.html',
    encapsulation,
    changeDetection,
    providers: [tuiInputColorOptionsProvider({format: 'hexa', align: 'end'})],
})
export default class Example {
    protected value = '#ff7f50cc';
}
