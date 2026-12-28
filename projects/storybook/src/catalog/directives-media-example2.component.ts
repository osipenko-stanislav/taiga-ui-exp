// Generated from demo/src/pages/directives/media/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {SECONDS_IN_MINUTE, TuiMedia} from '@taiga-ui/cdk';
import {TuiButton, TuiSlider} from '@taiga-ui/core';
@Component({
    imports: [FormsModule, OtusMotionDirective, TuiButton, TuiMedia, TuiSlider],
    templateUrl: './directives-media-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected currentTime = 0;
    protected paused = true;
    protected get icon(): string {
        return this.paused ? '@otus.outline.play-lined' : '@otus.outline.pause-lined';
    }
    protected getTime(time: number): string {
        const integer = Math.round(time || 0);
        const seconds = integer % SECONDS_IN_MINUTE;
        const minutes = (integer - seconds) / SECONDS_IN_MINUTE;
        const secondsString = String(seconds);
        const minutesString = String(minutes);
        const paddedSeconds =
            secondsString.length === 1 ? `0${secondsString}` : secondsString;
        const paddedMinutes =
            minutesString.length === 1 ? `0${minutesString}` : minutesString;
        return `${paddedMinutes}:${paddedSeconds}`;
    }
    protected toggleState(): void {
        this.paused = !this.paused;
    }
}
