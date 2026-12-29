import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiButton, TuiDialogService, TuiNotificationService} from '@taiga-ui/core';
import {TUI_CONFIRM, type TuiConfirmData} from '@taiga-ui/kit';
import {switchMap} from 'rxjs';
@Component({
    imports: [OtusMotionDirective, TuiButton],
    templateUrl: './components-confirm-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Example implements TuiConfirmData {
    private readonly dialogs = inject(TuiDialogService);
    private readonly alerts = inject(TuiNotificationService);
    public readonly appearances = [
        'primary',
        'primary-destructive',
        ['primary', 'action-destructive'],
    ] as const;
    public appearance = this.appearances[0];
    @Input() public no = 'No';
    @Input() public yes = 'Yes';
    public readonly content =
        'This is <code>PolymorpheusContent</code>, so it can be anything you like!';
    protected onClick(): void {
        this.dialogs
            .open<boolean>(TUI_CONFIRM, {
                label: 'Are you sure?',
                size: 's',
                data: this,
            })
            .pipe(switchMap((response) => this.alerts.open(String(response))))
            .subscribe();
    }
}
