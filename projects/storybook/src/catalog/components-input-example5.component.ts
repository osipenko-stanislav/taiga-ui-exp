// Generated from demo/src/pages/components/input/examples/5/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButtonX, TuiInput} from '@taiga-ui/core';
@Component({
    imports: [FormsModule, TuiButtonX, TuiInput],
    templateUrl: './components-input-example5.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = '';
    protected clear(): void {
        console.info('The custom clear handler has been invoked');
        this.value = '';
    }
}
