// Generated from demo/src/pages/components/data-list-wrapper/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInput} from '@taiga-ui/core';
import {TuiDataListWrapper} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, TuiDataListWrapper, TuiInput],
    templateUrl: './components-data-list-wrapper-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl('');
    protected readonly items = [
        ['Caesar', 'Greek', 'Apple and Chicken'],
        ['Broccoli Cheddar', 'Chicken and Rice', 'Chicken Noodle'],
    ] as const;
    protected labels = ['Salad', 'Soup'] as const;
}
