// Generated from demo/src/pages/components/range/examples/3/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiKeySteps} from '@taiga-ui/core';
import {TuiRange} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, JsonPipe, TuiRange],
    templateUrl: './components-range-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly ticksLabels = ['0', '10K', '100K', '500k', '1000K'];
    protected readonly segments = this.ticksLabels.length - 1;
    // 12.5% (of total distance) per step
    protected readonly stepPercentage = 100 / (2 * this.segments);
    protected value = [0, 100000];
    protected readonly keySteps: TuiKeySteps = [
        // [percent, value]
        [0, 0],
        [25, 10000],
        [50, 100000],
        [75, 500000],
        [100, 1000000],
    ];
}
