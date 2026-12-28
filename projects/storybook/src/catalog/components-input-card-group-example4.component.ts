// Generated from demo/src/pages/components/input-card-group/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiCard, TuiInputCardGroup} from '@taiga-ui/addon-commerce';
@Component({
    imports: [ReactiveFormsModule, TuiInputCardGroup],
    templateUrl: './components-input-card-group-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected control = new FormControl<TuiCard | null>({
        card: '',
        expire: '',
        cvc: '***',
    });
}
