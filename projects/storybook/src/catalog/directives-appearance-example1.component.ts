// Generated from demo/src/pages/directives/appearance/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAppearance, TuiDropdown} from '@taiga-ui/core';
@Component({
    imports: [TuiAppearance, TuiDropdown],
    templateUrl: './directives-appearance-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected open = false;
}
