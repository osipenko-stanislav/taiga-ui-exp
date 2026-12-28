// Generated from demo/src/pages/components/scrollbar/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiScrollbar, tuiScrollbarOptionsProvider} from '@taiga-ui/core';
@Component({
    imports: [TuiScrollbar],
    templateUrl: './components-scrollbar-example4.component.html',
    encapsulation,
    changeDetection,
    providers: [tuiScrollbarOptionsProvider({mode: 'hidden'})],
})
export default class Example {}
