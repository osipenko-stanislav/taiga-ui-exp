// Generated from demo/src/pages/components/tabs/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiNotificationService, TuiTextfield} from '@taiga-ui/core';
import {TuiInputNumber, TuiTabs} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, FormsModule, TuiInputNumber, TuiTabs, TuiTextfield],
    templateUrl: './components-tabs-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly alerts = inject(TuiNotificationService);
    protected activeItemIndex = 0;
    protected onClick(item: string): void {
        this.alerts.open(item).subscribe();
    }
}
