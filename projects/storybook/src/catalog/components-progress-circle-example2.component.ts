// Generated from demo/src/pages/components/progress-circle/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiProgress} from '@taiga-ui/kit';
@Component({
    imports: [TuiProgress],
    templateUrl: './components-progress-circle-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly sizes = ['xxs', 'xs', 's', 'm', 'l', 'xl', 'xxl'] as const;
}
