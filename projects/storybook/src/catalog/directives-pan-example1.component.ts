// Generated from demo/src/pages/directives/pan/examples/1/index.ts. Edit the demo source instead.
import {AsyncPipe} from '@angular/common';
import {Component, inject} from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiPan} from '@taiga-ui/cdk';
import {BehaviorSubject, map} from 'rxjs';
@Component({
    imports: [AsyncPipe, TuiPan],
    templateUrl: './directives-pan-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly sanitizer = inject(DomSanitizer);
    protected readonly coordinates$ = new BehaviorSubject([0, 0]);
    protected readonly transform$ = this.coordinates$.pipe(
        map((coords) =>
            this.sanitizer.bypassSecurityTrustStyle(
                `translate(${coords[0]}px, ${coords[1]}px)`,
            ),
        ),
    );
    protected get currentCoords(): number[] {
        return this.coordinates$.value;
    }
    protected onPan(delta: readonly [number, number]): void {
        this.coordinates$.next([
            (this.currentCoords[0] ?? 0) + delta[0],
            (this.currentCoords[1] ?? 0) + delta[1],
        ]);
    }
}
