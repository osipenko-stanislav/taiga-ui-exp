// Generated from demo/src/pages/components/input-phone-international/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiDropdown, TuiIcon} from '@taiga-ui/core';
import {type TuiCountryIsoCode} from '@taiga-ui/i18n';
import {
    TuiInputPhoneInternational,
    tuiInputPhoneInternationalOptionsProvider,
    TuiTooltip,
} from '@taiga-ui/kit';
import {getCountries} from 'libphonenumber-js';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [
        ReactiveFormsModule,
        TuiDemo,
        TuiDropdown,
        TuiIcon,
        TuiInputPhoneInternational,
        TuiTooltip,
    ],
    templateUrl: './components-input-phone-international-apipreview.component.html',
    changeDetection,
    providers: [
        tuiInputPhoneInternationalOptionsProvider({
            metadata: import('libphonenumber-js/max/metadata').then((m) => m.default),
        }),
    ],
})
export default class PageComponent {
    protected readonly routes = DemoRoute;
    protected readonly countriesVariants: ReadonlyArray<readonly TuiCountryIsoCode[]> = [
        ['RU', 'KZ', 'UA', 'BY'],
        getCountries(),
    ];
    protected countries = this.countriesVariants[0]!;
    protected countrySearch = false;
    protected readonly countryIsoCodeVariants: readonly TuiCountryIsoCode[] = [
        'RU',
        'KZ',
        'UA',
        'BY',
    ];
    protected countryIsoCode = this.countryIsoCodeVariants[0]!;
    protected formControl = new FormControl('', [
        Validators.required,
        Validators.minLength(9),
    ]);
    protected readonly examples = [
        'Choose metadata',
        'Choose any countries',
        'Mobile dropdown',
        'Customize with icons',
        'Customize separator',
        'Use phone format helpers',
    ];
}
