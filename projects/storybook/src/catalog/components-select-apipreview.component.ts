import {Input} from '@angular/core';
import {Component, computed, inject} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {WA_IS_MOBILE} from '@ng-web-apis/platform';
import {type TuiContext} from '@taiga-ui/cdk';
import {TuiDropdown, TuiInput} from '@taiga-ui/core';
import {TUI_COUNTRIES, TuiChevron, TuiDataListWrapper, TuiSelect} from '@taiga-ui/kit';
interface Country {
    id: string;
    name: string;
}
@Component({
    imports: [
        ReactiveFormsModule,
        TuiChevron,
        TuiDataListWrapper,
        TuiDropdown,
        TuiInput,
        TuiSelect,
    ],
    templateUrl: './components-select-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    private readonly countriesI18n = inject(TUI_COUNTRIES);
    protected readonly isMobile = inject(WA_IS_MOBILE);
    protected readonly control = new FormControl<Country | null>({
        id: 'US',
        name: 'USA',
    });
    protected readonly countries = computed(() =>
        Object.entries(this.countriesI18n()).map(([id, name]) => ({id, name})),
    );
    protected readonly textfieldContentVariants = [
        '',
        'TOP SECRET',
        ({$implicit: x}: TuiContext<any>) =>
            x?.name.includes('i') ? `->${x.name}<-` : x?.name,
    ];
    protected readonly handler = (item: Country): boolean =>
        item.id.charCodeAt(1) % 3 === 0;
    @Input() invalid = false;
    protected readonly countryName = (country: Country) => country.name;
    @Input() cleaner = true;
    @Input() fieldSize: 's' | 'm' | 'l' = 'l';
    @Input() dropdownOpen = false;
    @Input() readonly = false;
    @Input() set disabled(value: boolean) {
        if (value) this.control.disable();
        else this.control.enable();
    }
}
