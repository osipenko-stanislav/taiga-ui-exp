// Generated from demo/src/pages/components/input-month/examples/4/index.ts. Edit the demo source instead.
import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiMonth} from '@taiga-ui/cdk';
import {TuiLink} from '@taiga-ui/core';
import {TuiInputMonth} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputMonth, TuiLink],
    templateUrl: './components-input-month-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: TuiMonth | null = null;
    protected readonly open = signal(false);
    protected chooseTheOnlyCorrectOption(): void {
        this.value = new TuiMonth(1998, 2);
        this.open.set(false);
    }
}
