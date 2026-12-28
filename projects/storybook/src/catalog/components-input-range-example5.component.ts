// Generated from demo/src/pages/components/input-range/examples/5/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiKeySteps} from '@taiga-ui/core';
import {TuiInputRange} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, JsonPipe, TuiInputRange],
    templateUrl: './components-input-range-example5.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = [100000, 500000];
    protected readonly min = 0;
    protected readonly max = 1000000;
    protected readonly step = 5;
    protected readonly ticksLabels = ['0', '10K', '100K', '500k', '1000K'];
    protected readonly segments = this.ticksLabels.length - 1;
    protected readonly keySteps: TuiKeySteps = [
        // [percent, value]
        [0, this.min],
        [25, 10000],
        [50, 100000],
        [75, 500000],
        [100, this.max],
    ];
}
