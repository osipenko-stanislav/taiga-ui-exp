// Generated from demo/src/pages/components/sheet-dialog/examples/8/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {
    tuiSheetDialogOptionsProvider,
    TuiSheetDialogService,
} from '@taiga-ui/addon-mobile';
import {TuiButton} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton],
    templateUrl: './components-sheet-dialog-example8.component.html',
    encapsulation,
    changeDetection,
    // `themeColor` sets the `<meta name="theme-color">` (mobile address bar)
    // while the sheet is open, then reverts on close. Scope the service so the
    // option applies only to sheets opened from here; provide it once at the
    // application root to make it the default everywhere. Pass an empty string
    // to opt out.
    providers: [
        TuiSheetDialogService,
        tuiSheetDialogOptionsProvider({themeColor: '#ff1493'}),
    ],
})
export default class Example {
    private readonly service = inject(TuiSheetDialogService);
    protected onClick(): void {
        this.service
            .open(
                'On mobile, the browser address bar turns <b>pink</b> while this sheet is open.',
                {label: 'Address bar color'},
            )
            .subscribe();
    }
}
