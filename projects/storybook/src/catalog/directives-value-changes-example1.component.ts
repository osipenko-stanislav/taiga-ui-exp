// Generated from demo/src/pages/directives/value-changes/examples/1/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiValueChanges} from '@taiga-ui/cdk';
import {TuiInput, TuiLabel, TuiNotificationService} from '@taiga-ui/core';
@Component({
    imports: [ReactiveFormsModule, TuiInput, TuiLabel, TuiValueChanges],
    templateUrl: './directives-value-changes-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly alerts = inject(TuiNotificationService);
    protected readonly form = new FormGroup({
        control: new FormControl('', {updateOn: 'blur'}),
    });
    protected onChanges(value: string): void {
        this.alerts.open(value).subscribe();
    }
}
