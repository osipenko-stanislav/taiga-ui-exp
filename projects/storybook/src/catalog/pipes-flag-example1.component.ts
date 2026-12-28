// Generated from demo/src/pages/pipes/flag/examples/1/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiCountryIsoCode} from '@taiga-ui/i18n';
import {TUI_COUNTRIES, TuiFlagPipe} from '@taiga-ui/kit';
@Component({
    imports: [TuiFlagPipe],
    templateUrl: './pipes-flag-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly countryIsoCode: TuiCountryIsoCode = 'AE';
    protected readonly countriesNames = inject(TUI_COUNTRIES);
}
