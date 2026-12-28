// Generated from demo/src/pages/components/segmented/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiSegmented} from '@taiga-ui/kit';
@Component({
    imports: [TuiSegmented],
    templateUrl: './components-segmented-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly buttons = ['Track active index', 'To color tabs', 'Differently'];
    protected active = 0;
}
