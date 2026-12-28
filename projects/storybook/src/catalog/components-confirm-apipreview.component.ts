// Generated from demo/src/pages/components/confirm/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton, TuiDialogService, TuiNotificationService} from '@taiga-ui/core';
import {TUI_CONFIRM, type TuiConfirmData} from '@taiga-ui/kit';
import {switchMap} from 'rxjs';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiDemo],
    templateUrl: './components-confirm-apipreview.component.html',
    changeDetection,
})
export default class Example implements TuiConfirmData {
    private readonly dialogs = inject(TuiDialogService);
    private readonly alerts = inject(TuiNotificationService);
    protected readonly routes = DemoRoute;
    public readonly appearances = [
        'primary',
        'primary-destructive',
        ['primary', 'action-destructive'],
    ] as const;
    public appearance = this.appearances[0];
    public no = 'No';
    public yes = 'Yes';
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
