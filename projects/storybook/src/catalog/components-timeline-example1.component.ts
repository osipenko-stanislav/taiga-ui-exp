// Generated from demo/src/pages/components/timeline/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTimeline} from '@taiga-ui/kit';
@Component({
    imports: [TuiTimeline],
    templateUrl: './components-timeline-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items: ReadonlyArray<[number, number]> = [
        [0, 5],
        [12, 15],
        [24, 40],
    ];
}
