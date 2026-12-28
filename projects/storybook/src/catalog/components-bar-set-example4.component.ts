// Generated from demo/src/pages/components/bar-set/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiBarSet} from '@taiga-ui/addon-charts';
@Component({
    imports: [TuiBarSet],
    templateUrl: './components-bar-set-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly value = [30, 45, 12, 6, 20];
}
