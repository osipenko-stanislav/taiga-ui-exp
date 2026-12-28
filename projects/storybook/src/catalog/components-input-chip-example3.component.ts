// Generated from demo/src/pages/components/input-chip/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiBooleanHandler} from '@taiga-ui/cdk';
import {TuiButtonX} from '@taiga-ui/core';
import {TuiInputChip} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiButtonX, TuiInputChip],
    templateUrl: './components-input-chip-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly required = ['Required', 'Obligatory'];
    protected readonly control = new FormControl(this.required.concat('Removable'), {
        nonNullable: true,
    });
    protected readonly handler: TuiBooleanHandler<string> = (item) =>
        this.required.includes(item);
}
