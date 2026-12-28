// Generated from demo/src/pages/components/input-range/examples/4/index.ts. Edit the demo source instead.
import {I18nPluralPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputRange} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, I18nPluralPipe, TuiInputRange],
    templateUrl: './components-input-range-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = [0, 7];
    // See https://angular.dev/api/common/I18nPluralPipe#example
    protected readonly pluralize = {
        '=1': ' day later',
        other: ' days later',
    };
}
