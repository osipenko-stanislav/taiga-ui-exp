// Generated from demo/src/pages/components/toast/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiIcon} from '@taiga-ui/core';
import {TuiToast, TuiToastService} from '@taiga-ui/kit';
import {PolymorpheusComponent} from '@taiga-ui/polymorpheus';
@Component({
    imports: [TuiIcon, TuiToast],
    template: `
        <div tuiToast>
            <tui-icon
                icon="@otus.outline.alert-triangle-lined"
                [style.color]="'var(--tui-status-negative)'"
            />
            Lost connection.
            <br />
            Restore your internet to continue
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Toast {}
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiToast],
    templateUrl: './components-toast-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly toast = inject(TuiToastService);
    protected readonly template = signal(false);
    protected primitive(): void {
        this.toast
            .open('Alarm is set for next <b>Sunday</b>, March 8, 2026, 10:00', {
                autoClose: 0,
                data: '@otus.outline.alarm-clock-lined',
            })
            .subscribe();
    }
    protected component(): void {
        this.toast.open(new PolymorpheusComponent(Toast), {closable: false}).subscribe();
    }
}
