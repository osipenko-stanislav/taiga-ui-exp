// Generated from demo/src/pages/directives/swipe/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiSwipe, type TuiSwipeEvent} from '@taiga-ui/cdk';
@Component({
    imports: [TuiSwipe],
    templateUrl: './directives-swipe-example1.component.html',
    encapsulation,
    changeDetection,
    host: {'[class]': 'swiped'},
})
export default class Example {
    protected swiped = 'default';
    protected onSwipe(swipe: TuiSwipeEvent): void {
        this.swiped = swipe.direction;
    }
}
