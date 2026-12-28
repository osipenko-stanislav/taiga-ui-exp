// Generated from demo/src/pages/components/pager/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {AsyncPipe, isPlatformServer} from '@angular/common';
import {Component, inject, PLATFORM_ID, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {WA_IS_E2E} from '@ng-web-apis/platform';
import {TuiMapperPipe} from '@taiga-ui/cdk';
import {TuiButton} from '@taiga-ui/core';
import {TuiPager, TuiProgress} from '@taiga-ui/kit';
import {map, type Observable, of, takeWhile, tap, timer} from 'rxjs';
@Component({
    imports: [
        AsyncPipe,
        OtusMotionDirective,
        TuiButton,
        TuiMapperPipe,
        TuiPager,
        TuiProgress,
    ],
    templateUrl: './components-pager-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected static = inject(WA_IS_E2E) || isPlatformServer(inject(PLATFORM_ID));
    protected count = 10;
    protected readonly activeIndex = signal(0);
    protected readonly toProgress = (active: boolean): Observable<number> =>
        active && !this.static
            ? timer(0, 100).pipe(
                  map((i) => i * 5 + 20),
                  takeWhile((value) => value <= 100),
                  tap({complete: () => this.next()}),
              )
            : of(100);
    protected prev(): void {
        this.activeIndex.update((index) => Math.max(index - 1, 0));
    }
    protected next(): void {
        this.activeIndex.update((index) => Math.min(index + 1, this.count - 1));
    }
}
