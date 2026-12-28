// Generated from demo/src/pages/components/pin/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon, TuiTitle} from '@taiga-ui/core';
import {TuiBadge, TuiFade, TuiPin} from '@taiga-ui/kit';
@Component({
    imports: [TuiBadge, TuiFade, TuiIcon, TuiPin, TuiTitle],
    templateUrl: './components-pin-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected a = true;
    protected b = false;
    protected c = false;
    protected d = false;
}
