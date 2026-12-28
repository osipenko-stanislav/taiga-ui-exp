// Generated from demo/src/pages/components/bottom-sheet/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, type ElementRef, viewChild} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiBottomSheet} from '@taiga-ui/addon-mobile';
import {TuiButton, TuiTitle} from '@taiga-ui/core';
import {TuiHeader} from '@taiga-ui/layout';
@Component({
    imports: [TuiBottomSheet, OtusMotionDirective, TuiButton, TuiHeader, TuiTitle],
    templateUrl: './components-bottom-sheet-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly button = viewChild<ElementRef<HTMLElement>>('buttons');
    protected readonly stops = ['112px'] as const;
    protected onScroll({clientHeight, scrollTop}: HTMLElement): void {
        const offset = Number.parseInt(this.stops[0], 10);
        const top = Math.min(scrollTop, clientHeight - offset);
        const transform = `translate3d(0, ${-top}px, 0)`;
        this.button()?.nativeElement.style.setProperty('transform', transform);
    }
}
