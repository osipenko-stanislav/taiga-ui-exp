// Generated from demo/src/pages/components/pin/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon} from '@taiga-ui/core';
import {TuiBadge, TuiPin} from '@taiga-ui/kit';
@Component({
    imports: [TuiBadge, TuiIcon, TuiPin],
    templateUrl: './components-pin-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected a = true;
    protected b = false;
    protected c = true;
    protected d = false;
}
