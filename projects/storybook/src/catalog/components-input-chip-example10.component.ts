// Generated from demo/src/pages/components/input-chip/examples/10/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {
    CdkFixedSizeVirtualScroll,
    CdkVirtualForOf,
    CdkVirtualScrollViewport,
} from '@angular/cdk/scrolling';
import {Component, computed, viewChild} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TUI_DEFAULT_MATCHER} from '@taiga-ui/cdk';
import {
    TuiButton,
    TuiDataList,
    TuiInput,
    TuiScrollControls,
    TuiScrollRef,
    TuiSelectLike,
    type TuiTextfieldComponent,
} from '@taiga-ui/core';
import {TuiChevron, TuiInputChip, TuiMultiSelect} from '@taiga-ui/kit';
@Component({
    imports: [
        CdkFixedSizeVirtualScroll,
        CdkVirtualForOf,
        CdkVirtualScrollViewport,
        FormsModule,
        ReactiveFormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiChevron,
        TuiDataList,
        TuiInput,
        TuiInputChip,
        TuiMultiSelect,
        TuiScrollControls,
        TuiScrollRef,
        TuiSelectLike,
    ],
    templateUrl: './components-input-chip-example10.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly filter = viewChild<TuiTextfieldComponent<string>>('filter');
    protected readonly items: string[] = Array.from({length: 3000}).map(
        (_, i) => `Item #${i}`,
    );
    protected value: string[] = [];
    protected readonly filtered = computed((value = this.filter()?.value()) =>
        value
            ? this.items.filter((item) => TUI_DEFAULT_MATCHER(item, value))
            : this.items,
    );
    protected get content(): string {
        return this.value.length
            ? `Selected ${this.value.length} out of ${this.items.length}`
            : '';
    }
    protected onClick(): void {
        this.value = this.items.filter((_, i) => i < 2000);
    }
}
