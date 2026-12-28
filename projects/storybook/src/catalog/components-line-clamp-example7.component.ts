// Generated from demo/src/pages/components/line-clamp/examples/7/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiLineClamp} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiLineClamp],
    templateUrl: './components-line-clamp-example7.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly hasOverflownContent = signal<boolean | null>(null);
    protected linesLimit = 2;
    protected toggle(): void {
        this.linesLimit = this.collapsed ? 12 : 2;
    }
    private get collapsed(): boolean {
        return this.linesLimit === 2;
    }
}
