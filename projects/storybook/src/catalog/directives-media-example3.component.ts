// Generated from demo/src/pages/directives/media/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, ViewEncapsulation} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiMedia} from '@taiga-ui/cdk';
import {TuiButton, TuiLink, TuiSlider} from '@taiga-ui/core';
@Component({
    imports: [FormsModule, OtusMotionDirective, TuiButton, TuiLink, TuiMedia, TuiSlider],
    templateUrl: './directives-media-example3.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection,
})
export default class Example {
    protected currentTime = 0;
    protected paused = true;
    protected get icon(): string {
        return this.paused ? '@otus.outline.play-lined' : '@otus.outline.pause-lined';
    }
    protected toggleState(): void {
        this.paused = !this.paused;
    }
}
