// Generated from demo/src/pages/components/copy/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon, TuiInput} from '@taiga-ui/core';
import {TuiCopy, TuiInputChip} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiCopy, TuiIcon, TuiInput, TuiInputChip],
    templateUrl: './components-copy-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = '';
    protected multiValue = ['I', 'love', 'Taiga UI'];
}
