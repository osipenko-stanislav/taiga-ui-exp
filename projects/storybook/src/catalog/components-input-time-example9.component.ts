// Generated from demo/src/pages/components/input-time/examples/9/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {maskitoParseTime} from '@maskito/kit';
import {TuiTime} from '@taiga-ui/cdk';
import {TuiInputTime, tuiInputTimeOptionsProvider} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, JsonPipe, TuiInputTime],
    templateUrl: './components-input-time-example9.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiInputTimeOptionsProvider({
            valueTransformer: {
                fromControlValue(controlValue: string): TuiTime | null {
                    return controlValue
                        ? TuiTime.fromAbsoluteMilliseconds(
                              maskitoParseTime(controlValue, {mode: 'HH:MM'}),
                          )
                        : null;
                },
                toControlValue(time: TuiTime | null): string {
                    return time ? time.toString() : '';
                },
            },
        }),
    ],
})
export default class Example {
    protected value = '';
}
