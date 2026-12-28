// Generated from demo/src/pages/components/combo-box/examples/13/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiFilterByInputPipe, TuiNotificationService} from '@taiga-ui/core';
import {TuiChevron, TuiComboBox, TuiDataListWrapper} from '@taiga-ui/kit';
import {CustomComboBox} from '../example/custom-combo-box';
@Component({
    imports: [
        CustomComboBox,
        FormsModule,
        TuiChevron,
        TuiComboBox,
        TuiDataListWrapper,
        TuiFilterByInputPipe,
    ],
    templateUrl: './components-combo-box-example13.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly alerts = inject(TuiNotificationService);
    protected readonly items = inject<string[]>('Pythons' as any);
    protected value: string | null = null;
}
