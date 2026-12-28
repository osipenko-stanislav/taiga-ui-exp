// Generated from demo/src/pages/components/button-select/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiDropdown} from '@taiga-ui/core';
import {TuiButtonSelect, TuiDataListWrapper} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiButtonSelect,
        TuiDataListWrapper,
        TuiDropdown,
    ],
    templateUrl: './components-button-select-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items: string[] = inject('Pythons' as any);
    protected value = this.items[0];
}
