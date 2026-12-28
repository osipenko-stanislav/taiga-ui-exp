// Generated from demo/src/pages/components/line-clamp/examples/3/index.ts. Edit the demo source instead.
import {ChangeDetectorRef, Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {WA_WINDOW} from '@ng-web-apis/common';
import {TuiLineClamp} from '@taiga-ui/kit';
@Component({
    imports: [TuiLineClamp],
    templateUrl: './components-line-clamp-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly win = inject(WA_WINDOW);
    private readonly cdr = inject(ChangeDetectorRef);
    protected lineHeight = Number.NaN;
    protected lineLimit = Number.NaN;
    protected getDynamicLineHeight(element: HTMLDivElement): number {
        return Number.parseInt(this.win.getComputedStyle(element).lineHeight, 10);
    }
    protected getDynamicLineLimit(element: HTMLDivElement): number {
        return Math.floor(element.offsetHeight / 24);
    }
    protected onResize(element: HTMLDivElement): void {
        this.lineHeight = this.getDynamicLineHeight(element);
        this.lineLimit = this.getDynamicLineLimit(element);
        this.cdr.detectChanges();
    }
}
