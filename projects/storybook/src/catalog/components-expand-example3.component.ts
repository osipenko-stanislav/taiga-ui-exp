// Generated from demo/src/pages/components/expand/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {AsyncPipe} from '@angular/common';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TUI_FALSE_HANDLER, TuiItem} from '@taiga-ui/cdk';
import {TuiButton, TuiExpand, TuiLoader} from '@taiga-ui/core';
import {TuiElasticContainer} from '@taiga-ui/layout';
import {map, startWith, timer} from 'rxjs';
@Component({
    imports: [
        AsyncPipe,
        OtusMotionDirective,
        TuiButton,
        TuiElasticContainer,
        TuiExpand,
        TuiItem,
        TuiLoader,
    ],
    templateUrl: './components-expand-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly loading$ = timer(2000).pipe(
        map(TUI_FALSE_HANDLER),
        startWith(true),
    );
    protected expanded = false;
}
