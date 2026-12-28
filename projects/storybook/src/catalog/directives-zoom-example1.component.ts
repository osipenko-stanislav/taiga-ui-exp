// Generated from demo/src/pages/directives/zoom/examples/1/index.ts. Edit the demo source instead.
import {AsyncPipe, DecimalPipe} from '@angular/common';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiClamp, TuiZoom, type TuiZoomEvent} from '@taiga-ui/cdk';
import {scan, startWith, Subject} from 'rxjs';
@Component({
    imports: [AsyncPipe, DecimalPipe, TuiZoom],
    templateUrl: './directives-zoom-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly delta$ = new Subject<number>();
    protected readonly scale$ = this.delta$.pipe(
        scan((scale, next) => tuiClamp(scale + next, 0.5, 3), 1),
        startWith(1),
    );
    protected onZoom({delta}: TuiZoomEvent): void {
        this.delta$.next(delta);
    }
}
