// Generated from demo/src/pages/pipes/emails/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiInput, TuiLabel} from '@taiga-ui/core';
import {TuiDataListWrapper, TuiEmailsPipe} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        ReactiveFormsModule,
        TuiDataListWrapper,
        TuiEmailsPipe,
        TuiInput,
        TuiLabel,
    ],
    templateUrl: './pipes-emails-example1.component.html',
    changeDetection,
})
export default class Example {
    protected default = '';
    protected custom = '';
    protected readonly emails = ['google.com', 'github.com', 'taiga-ui.dev'];
}
