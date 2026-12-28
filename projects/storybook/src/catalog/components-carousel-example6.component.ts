// Generated from demo/src/pages/components/carousel/examples/6/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiCarousel} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiCarousel],
    templateUrl: './components-carousel-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly index = signal(0);
}
