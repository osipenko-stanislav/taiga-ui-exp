// Generated from demo/src/pages/directives/dropdown/examples/3/index.ts. Edit the demo source instead.
import {AsyncPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDropdown, TuiInput} from '@taiga-ui/core';
import {TuiSwitch} from '@taiga-ui/kit';
import {PolymorpheusTemplate} from '@taiga-ui/polymorpheus';
import {interval, map} from 'rxjs';
@Component({
    imports: [
        AsyncPipe,
        FormsModule,
        PolymorpheusTemplate,
        TuiDropdown,
        TuiInput,
        TuiSwitch,
    ],
    templateUrl: './directives-dropdown-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected open = false;
    protected value = 'some data';
    protected showBigText$ = interval(3000).pipe(map((i) => !(i % 2)));
}
