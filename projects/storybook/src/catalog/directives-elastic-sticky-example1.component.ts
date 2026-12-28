// Generated from demo/src/pages/directives/elastic-sticky/examples/1/index.ts. Edit the demo source instead.
import {AsyncPipe} from '@angular/common';
import {type AfterViewInit, Component, viewChild} from '@angular/core';
import {outputToObservable} from '@angular/core/rxjs-interop';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAmountPipe} from '@taiga-ui/addon-commerce';
import {TuiElasticSticky} from '@taiga-ui/addon-mobile';
import {tuiClamp} from '@taiga-ui/cdk';
import {TuiScrollbar} from '@taiga-ui/core';
import {distinctUntilChanged, map, type Observable, startWith} from 'rxjs';
@Component({
    imports: [AsyncPipe, TuiAmountPipe, TuiElasticSticky, TuiScrollbar],
    templateUrl: './directives-elastic-sticky-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example implements AfterViewInit {
    protected readonly elasticSticky = viewChild(TuiElasticSticky);
    protected scale$?: Observable<number>;
    public ngAfterViewInit(): void {
        const sticky = this.elasticSticky();
        if (!sticky) {
            return;
        }
        // If we use it like that instead of (tuiElasticSticky)="onElasticSticky($event)"
        // we will not trigger unnecessary change detection when scale is less than 0.5
        this.scale$ = outputToObservable(sticky.tuiElasticSticky).pipe(
            map((scale) => tuiClamp(scale, 0.5, 1)),
            startWith(1),
            distinctUntilChanged(),
        );
    }
}
