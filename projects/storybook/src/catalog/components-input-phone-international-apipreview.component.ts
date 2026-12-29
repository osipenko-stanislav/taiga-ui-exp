import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiDropdown, TuiIcon} from '@taiga-ui/core';
import {type TuiCountryIsoCode} from '@taiga-ui/i18n';
import {
    TuiInputPhoneInternational,
    tuiInputPhoneInternationalOptionsProvider,
    TuiTooltip,
} from '@taiga-ui/kit';
import {getCountries} from 'libphonenumber-js';
@Component({
    imports: [
        ReactiveFormsModule,
        TuiDropdown,
        TuiIcon,
        TuiInputPhoneInternational,
        TuiTooltip,
    ],
    templateUrl: './components-input-phone-international-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [
        tuiInputPhoneInternationalOptionsProvider({
            metadata: import('libphonenumber-js/max/metadata').then((m) => m.default),
        }),
    ],
})
export default class PageComponent {
    protected readonly countriesVariants: ReadonlyArray<readonly TuiCountryIsoCode[]> = [
        ['RU', 'KZ', 'UA', 'BY'],
        getCountries(),
    ];
    protected countries = this.countriesVariants[0]!;
    @Input() protected countrySearch = false;
    protected readonly countryIsoCodeVariants: readonly TuiCountryIsoCode[] = [
        'RU',
        'KZ',
        'UA',
        'BY',
    ];
    @Input() protected countryIsoCode = this.countryIsoCodeVariants[0]!;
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
    @Input() invalid = false;
    @Input() cleaner = true;
    @Input() fieldSize: 's' | 'm' | 'l' = 'l';
    @Input() readonly = false;
    @Input() set disabled(value: boolean) {
        if (value) this.formControl.disable();
        else this.formControl.enable();
    }
}
