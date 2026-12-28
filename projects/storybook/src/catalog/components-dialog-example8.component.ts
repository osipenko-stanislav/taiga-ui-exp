// Generated from demo/src/pages/components/dialog/examples/8/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiButton, TuiDialogService} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton],
    templateUrl: './components-dialog-example8.component.html',
    changeDetection,
})
export default class Example {
    private readonly dialogs = inject(TuiDialogService);
    protected show(): void {
        this.dialogs
            .open('The width of this dialog is defined by its content.', {
                label: 'Content-sized dialog',
                size: null,
            })
            .subscribe();
    }
}
