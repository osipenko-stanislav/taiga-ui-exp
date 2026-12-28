// Generated from demo/src/pages/components/surface/examples/5/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiRipple} from '@taiga-ui/addon-mobile';
import {TuiSurface} from '@taiga-ui/layout';
@Component({
    imports: [FormsModule, TuiRipple, TuiSurface],
    templateUrl: './components-surface-example5.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = null;
}
