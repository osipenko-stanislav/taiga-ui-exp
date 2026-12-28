// Generated from demo/src/pages/components/tooltip/examples/1/index.ts. Edit the demo source instead.
import {AsyncPipe} from '@angular/common';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon, TuiLoader} from '@taiga-ui/core';
import {TuiTooltip} from '@taiga-ui/kit';
import {interval, map, startWith} from 'rxjs';
@Component({
    imports: [AsyncPipe, TuiIcon, TuiLoader, TuiTooltip],
    templateUrl: './components-tooltip-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected isLoading$ = interval(2000).pipe(
        map((i) => Boolean(i % 2)),
        startWith(true),
    );
}
