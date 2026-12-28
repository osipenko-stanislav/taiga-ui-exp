// Generated from demo/src/pages/components/sheet-dialog/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {AsyncPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiSheetDialog} from '@taiga-ui/addon-mobile';
import {TUI_DEFAULT_MATCHER, tuiControlValue} from '@taiga-ui/cdk';
import {TuiButton, TuiInput} from '@taiga-ui/core';
import {TuiAutoColorPipe, TuiAvatar, TuiInitialsPipe} from '@taiga-ui/kit';
import {TuiFloatingContainer} from '@taiga-ui/layout';
import {map} from 'rxjs';
const USERS = [
    'John Doe',
    'Jane Doe',
    'John Smith',
    'Jane Smith',
    'John Johnson',
    'Jane Johnson',
    'John Williams',
    'Jane Williams',
    'John Brown',
    'Jane Brown',
    'John Davis',
    'Jane Davis',
    'John Miller',
    'Jane Miller',
    'John Wilson',
    'Jane Wilson',
];
@Component({
    imports: [
        AsyncPipe,
        ReactiveFormsModule,
        TuiAutoColorPipe,
        TuiAvatar,
        OtusMotionDirective,
        TuiButton,
        TuiFloatingContainer,
        TuiInitialsPipe,
        TuiInput,
        TuiSheetDialog,
    ],
    templateUrl: './components-sheet-dialog-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected open = false;
    protected readonly offset = 16;
    protected readonly search = new FormControl('');
    protected readonly users$ = tuiControlValue<string>(this.search).pipe(
        map((search) => USERS.filter((user) => TUI_DEFAULT_MATCHER(user, search))),
    );
    protected toggle(open: boolean): void {
        this.open = open;
        if (open) {
            this.search.setValue('');
        }
    }
}
