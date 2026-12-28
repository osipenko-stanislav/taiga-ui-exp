// Generated from demo/src/pages/components/input-inline/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAutoFocus} from '@taiga-ui/cdk';
import {TuiButton, TuiNotificationService} from '@taiga-ui/core';
import {TuiInputInline} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiAutoFocus, OtusMotionDirective, TuiButton, TuiInputInline],
    templateUrl: './components-input-inline-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly alerts = inject(TuiNotificationService);
    protected readonly heading = signal('Page heading');
    protected readonly editing = signal(false);
    protected save(): void {
        this.editing.set(false);
        this.alerts.open(this.heading, {label: 'New heading'}).subscribe();
    }
}
