// Generated from demo/src/pages/components/elastic-container/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiElasticContainer} from '@taiga-ui/layout';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiElasticContainer],
    templateUrl: './components-elastic-container-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected content = 1;
    protected add(): void {
        this.content++;
    }
    protected remove(): void {
        this.content--;
    }
}
