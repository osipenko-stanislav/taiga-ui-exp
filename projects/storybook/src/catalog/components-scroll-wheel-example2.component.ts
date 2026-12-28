// Generated from demo/src/pages/components/scroll-wheel/examples/2/index.ts. Edit the demo source instead.
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiScrollWheel} from '@taiga-ui/experimental';
@Component({
    imports: [TuiScrollWheel],
    templateUrl: './components-scroll-wheel-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly hours = signal(-2);
    protected readonly minutes = signal(-2);
    protected getHours(index: number): string {
        return (((index % 24) + 24) % 24).toString().padStart(2, '0');
    }
    protected getMinutes(index: number): string {
        return (((index % 60) + 60) % 60).toString().padStart(2, '0');
    }
}
