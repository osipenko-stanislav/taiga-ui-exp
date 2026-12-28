// Generated from demo/src/pages/components/sheet-dialog/examples/7/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiSheetDialog, type TuiSheetDialogOptions} from '@taiga-ui/addon-mobile';
import {TuiButton} from '@taiga-ui/core';
import {TuiFloatingContainer} from '@taiga-ui/layout';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiFloatingContainer, TuiSheetDialog],
    templateUrl: './components-sheet-dialog-example7.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected open = false;
    protected readonly options: Partial<TuiSheetDialogOptions> = {
        label: 'Alexander Inkin',
        closable: true,
        appearance: 'fullscreen',
    };
}
