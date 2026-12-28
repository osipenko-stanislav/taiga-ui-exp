// Generated from demo/src/pages/directives/progress-segmented/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiProgress} from '@taiga-ui/kit';
@Component({
    imports: [TuiProgress],
    templateUrl: './directives-progress-segmented-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly arrayColors = [
        '#39b54a',
        '#ffd450',
        '#ffd450',
        '#fcc521',
        '#fab619',
        '#f8a34d',
        '#e01f19',
    ];
}
