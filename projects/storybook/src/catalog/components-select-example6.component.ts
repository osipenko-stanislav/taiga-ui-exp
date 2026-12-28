// Generated from demo/src/pages/components/select/examples/6/index.ts. Edit the demo source instead.
import {ScrollingModule} from '@angular/cdk/scrolling';
import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDataList, TuiScrollControls, TuiScrollRef} from '@taiga-ui/core';
import {TUI_COUNTRIES, TuiChevron, TuiSelect} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        ScrollingModule,
        TuiChevron,
        TuiDataList,
        TuiScrollControls,
        TuiScrollRef,
        TuiSelect,
    ],
    templateUrl: './components-select-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly countries = Object.values(inject(TUI_COUNTRIES)());
    protected value = null;
}
