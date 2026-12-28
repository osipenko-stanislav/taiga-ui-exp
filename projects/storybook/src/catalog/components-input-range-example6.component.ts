// Generated from demo/src/pages/components/input-range/examples/6/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputRange} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, JsonPipe, TuiInputRange],
    templateUrl: './components-input-range-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = [0.25, 0.75];
    // Form control can only contain decimal number which is multiple of this constant
    protected quantum = 0.05;
    // But granularity of each discrete slider step is equal to this constant
    protected readonly step = 0.25;
}
