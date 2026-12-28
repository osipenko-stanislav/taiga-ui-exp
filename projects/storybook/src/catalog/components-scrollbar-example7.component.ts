// Generated from demo/src/pages/components/scrollbar/examples/7/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiScrollbar, tuiScrollbarOptionsProvider} from '@taiga-ui/core';
@Component({
    selector: 'example-7',
    imports: [TuiScrollbar],
    templateUrl: './components-scrollbar-example7.component.html',
    encapsulation,
    changeDetection,
    providers: [tuiScrollbarOptionsProvider({mode: 'hover'})],
})
export default class Example {}
