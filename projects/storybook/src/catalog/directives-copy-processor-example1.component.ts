// Generated from demo/src/pages/directives/copy-processor/examples/1/index.ts. Edit the demo source instead.
import {Component, computed, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiCopyProcessor, type TuiStringHandler} from '@taiga-ui/cdk';
import {TUI_NUMBER_FORMAT, TuiNotificationService, TuiTextfield} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiCopyProcessor, TuiInputNumber, TuiTextfield],
    templateUrl: './directives-copy-processor-example1.component.html',
    encapsulation,
    changeDetection,
    host: {'(copy)': 'onCopy($event)'},
})
export default class Example {
    private readonly alerts = inject(TuiNotificationService);
    protected value = 12345.67;
    protected format = inject(TUI_NUMBER_FORMAT);
    protected readonly numberProcessor = computed(
        ({decimalSeparator, thousandSeparator} = this.format()) =>
            (text: string) =>
                text.replace(decimalSeparator, '.').replaceAll(thousandSeparator, ''),
    );
    protected onCopy(event: ClipboardEvent): void {
        this.alerts.open(event.clipboardData?.getData('text/plain') ?? '').subscribe();
    }
    protected readonly textProcessor: TuiStringHandler<string> = (text) =>
        text.toUpperCase();
}
