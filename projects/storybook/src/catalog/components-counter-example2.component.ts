// Generated from demo/src/pages/components/counter/examples/2/index.ts. Edit the demo source instead.
import {I18nPluralPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiCounter} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, I18nPluralPipe, TuiCounter],
    templateUrl: './components-counter-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = 0;
    protected readonly pluralize = {
        '=0': '',
        '=1': ' pc',
        other: ' pcs',
    };
}
