// Generated from demo/src/pages/components/meter/index.ts. Edit the demo source instead.
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiMeter} from '@taiga-ui/kit';
@Component({
    imports: [TuiDemo, TuiMeter],
    templateUrl: './components-meter-apipreview.component.html',
    changeDetection,
})
export default class Example {
    protected readonly min = signal('0');
    protected readonly max = signal('1');
    protected readonly low = signal('0');
    protected readonly high = signal('1');
    protected readonly optimum = signal('0.5');
    protected readonly value = signal('0');
}
