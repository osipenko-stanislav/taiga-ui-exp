import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {type TuiCountryIsoCode} from '@taiga-ui/i18n';
import {TuiFlagPipe} from '@taiga-ui/kit';
import {getCountries} from 'libphonenumber-js';
@Component({
    imports: [TuiFlagPipe],
    templateUrl: './pipes-flag-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected countryIsoCodeVariants = getCountries();
    protected countryIsoCode: TuiCountryIsoCode = 'FR';
}
