// Generated from demo/src/pages/directives/media/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiHighDpi, TuiMedia} from '@taiga-ui/cdk';
@Component({
    imports: [TuiHighDpi, TuiMedia],
    templateUrl: './directives-media-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected currentTime = 0;
    protected volume = 1;
    protected paused = true;
}
