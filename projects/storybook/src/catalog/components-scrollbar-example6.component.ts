// Generated from demo/src/pages/components/scrollbar/examples/6/index.ts. Edit the demo source instead.
import {
    CdkFixedSizeVirtualScroll,
    CdkVirtualForOf,
    CdkVirtualScrollViewport,
} from '@angular/cdk/scrolling';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiScrollControls, TuiScrollRef} from '@taiga-ui/core';
@Component({
    imports: [
        CdkFixedSizeVirtualScroll,
        CdkVirtualForOf,
        CdkVirtualScrollViewport,
        TuiScrollControls,
        TuiScrollRef,
    ],
    templateUrl: './components-scrollbar-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected items = Array.from({length: 10000}).map((_, i) => `Item #${i}`);
    protected add(): void {
        this.items = [...this.items, `Item #${this.items.length}`];
    }
}
