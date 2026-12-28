// Generated from demo/src/pages/components/tooltip/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiHintOptionsProvider, TuiIcon} from '@taiga-ui/core';
import {TuiTooltip} from '@taiga-ui/kit';
@Component({
    imports: [TuiIcon, TuiTooltip],
    templateUrl: './components-tooltip-example4.component.html',
    encapsulation,
    changeDetection,
    providers: [tuiHintOptionsProvider({icon: '@otus.outline.camera-01-lined'})],
})
export default class Example {}
