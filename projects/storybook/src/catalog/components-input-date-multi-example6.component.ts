// Generated from demo/src/pages/components/input-date-multi/examples/6/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDay} from '@taiga-ui/cdk';
import {TuiTextfield} from '@taiga-ui/core';
import {TuiInputDateMulti, tuiInputDateMultiOptionsProvider} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, JsonPipe, TuiInputDateMulti, TuiTextfield],
    templateUrl: './components-input-date-multi-example6.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiInputDateMultiOptionsProvider({
            valueTransformer: {
                fromControlValue: (value: Date[]): TuiDay[] =>
                    value.map((d) => TuiDay.fromUtcNativeDate(d)),
                toControlValue: (value: TuiDay[]): Date[] =>
                    value.map((day) => day.toUtcNativeDate()),
            },
        }),
    ],
})
export default class Example {
    protected value: Date[] | null = [
        TuiDay.currentLocal().append({day: -1}).toLocalNativeDate(),
        TuiDay.currentLocal().toLocalNativeDate(),
        TuiDay.currentLocal().append({day: 1}).toLocalNativeDate(),
    ];
}
