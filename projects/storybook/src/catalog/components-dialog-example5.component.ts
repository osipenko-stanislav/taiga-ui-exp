// Generated from demo/src/pages/components/dialog/examples/5/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {Router} from '@angular/router';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TUI_DIALOGS_CLOSE, TuiButton, TuiDialog, TuiTitle} from '@taiga-ui/core';
import {TuiHeader} from '@taiga-ui/layout';
import {merge} from 'rxjs';
import {AuthService} from '../example/helpers/dialog-5/service';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiDialog, TuiHeader, TuiTitle],
    templateUrl: './components-dialog-example5.component.html',
    encapsulation,
    changeDetection,
    providers: [
        // This has to be added to global providers, shown here for demonstration purposes only
        {
            provide: TUI_DIALOGS_CLOSE,
            useFactory: () => merge(inject(AuthService), inject(Router).events),
        },
    ],
})
export default class Example {
    protected readonly auth = inject(AuthService);
    protected open = false;
}
