// Generated from demo/src/pages/components/slides/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiGroup, TuiTitle} from '@taiga-ui/core';
import {TuiElasticContainer, TuiSlides} from '@taiga-ui/layout';
@Component({
    imports: [
        OtusMotionDirective,
        TuiButton,
        TuiElasticContainer,
        TuiGroup,
        TuiSlides,
        TuiTitle,
    ],
    templateUrl: './components-slides-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items = ['First slide ', 'Second slide ', 'Third slide '];
    protected index = 0;
}
