// Generated from demo/src/pages/pipes/flag/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {type TuiCountryIsoCode} from '@taiga-ui/i18n';
import {TuiFlagPipe} from '@taiga-ui/kit';
import {getCountries} from 'libphonenumber-js';
@Component({
    imports: [TuiDemo, TuiFlagPipe],
    templateUrl: './pipes-flag-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected countryIsoCodeVariants = getCountries();
    protected countryIsoCode: TuiCountryIsoCode = 'FR';
}
