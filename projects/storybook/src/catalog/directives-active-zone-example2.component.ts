// Generated from demo/src/pages/directives/active-zone/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiActiveZone} from '@taiga-ui/cdk';
import {TuiButton, TuiDialogService, TuiInput} from '@taiga-ui/core';
@Component({
    imports: [TuiActiveZone, OtusMotionDirective, TuiButton, TuiInput],
    templateUrl: './directives-active-zone-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly dialog = inject(TuiDialogService);
    protected active = false;
    protected onZone(active: boolean): void {
        console.info(active);
        this.active = active;
    }
    protected onClick(): void {
        this.dialog
            .open(
                'Dialogs automatically attach themselves to the currently active zone',
                {label: "I'm inside", size: 's'},
            )
            .subscribe();
    }
}
