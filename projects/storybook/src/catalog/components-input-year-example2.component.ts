// Generated from demo/src/pages/components/input-year/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiBooleanHandler} from '@taiga-ui/cdk';
import {TuiInputYear} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputYear],
    templateUrl: './components-input-year-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value: number | null = null;
    protected readonly disabledHandler: TuiBooleanHandler<number> = (value) =>
        [2020, 2022].includes(value);
}
