// Generated from demo/src/pages/components/chip/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiCheckbox, TuiNotificationService} from '@taiga-ui/core';
import {TuiChip} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, OtusMotionDirective, TuiButton, TuiCheckbox, TuiChip],
    templateUrl: './components-chip-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly alerts = inject(TuiNotificationService);
    protected readonly checked = [true, false, true];
    protected readonly values = ['test', 'Some text', 'WOW!'];
    protected onChip(index: number): void {
        this.alerts.open(`Clicked chip ${index + 1}`).subscribe();
    }
    protected onX(index: number): void {
        this.alerts
            .open(`Removed chip ${index + 1}`, {appearance: 'negative'})
            .subscribe();
    }
}
