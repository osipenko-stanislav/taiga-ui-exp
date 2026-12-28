// Generated from demo/src/pages/components/input-year/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiYear} from '@taiga-ui/cdk';
import {tuiInputInputYearOptionsProvider, TuiInputYear} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputYear],
    templateUrl: './components-input-year-example3.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiInputInputYearOptionsProvider({
            valueTransformer: {
                fromControlValue: (date: TuiYear | null): number | null =>
                    date?.year ?? null,
                toControlValue: (year: number | null): TuiYear | null =>
                    typeof year === 'number' ? new TuiYear(year) : null,
            },
        }),
    ],
})
export default class Example {
    protected value: TuiYear | null = new TuiYear(new Date().getFullYear());
}
