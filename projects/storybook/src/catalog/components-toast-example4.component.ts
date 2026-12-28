// Generated from demo/src/pages/components/toast/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiPortalContext} from '@taiga-ui/cdk';
import {TuiButton, TuiIcon} from '@taiga-ui/core';
import {TuiToast, type TuiToastOptions, TuiToastService} from '@taiga-ui/kit';
import {injectContext, PolymorpheusComponent} from '@taiga-ui/polymorpheus';
@Component({
    imports: [TuiIcon, TuiToast],
    template: `
        <div
            tuiToast
            [attr.data-appearance]="appearance"
        >
            <tui-icon
                icon="@otus.outline.alert-triangle-lined"
                [style.color]="'var(--tui-status-negative)'"
            />
            Lost connection.
            <br />
            Restore your internet to continue
        </div>
    `,
    styles: `
        [data-appearance='custom-warning'] {
            background: var(--tui-service-autofill-background);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Toast {
    protected readonly appearance =
        injectContext<TuiPortalContext<TuiToastOptions<void>>>().appearance;
}
@Component({
    imports: [OtusMotionDirective, TuiButton],
    templateUrl: './components-toast-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly toast = inject(TuiToastService);
    protected component(): void {
        this.toast
            .open(new PolymorpheusComponent(Toast), {
                closable: false,
                appearance: 'custom-warning',
            })
            .subscribe();
    }
}
