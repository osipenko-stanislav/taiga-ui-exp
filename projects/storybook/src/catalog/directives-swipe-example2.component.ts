// Generated from demo/src/pages/directives/swipe/examples/2/index.ts. Edit the demo source instead.
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiSwipe, type TuiSwipeEvent} from '@taiga-ui/cdk';
import {TuiPopup} from '@taiga-ui/core';
import {TuiDrawer} from '@taiga-ui/kit';
@Component({
    imports: [TuiDrawer, TuiPopup, TuiSwipe],
    templateUrl: './directives-swipe-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly open = signal(false);
    protected onSwipe(swipe: TuiSwipeEvent): void {
        console.info(swipe.direction);
        if (swipe.direction === 'left') {
            this.open.set(true);
        }
        if (swipe.direction === 'right') {
            this.open.set(false);
        }
    }
}
