// Generated from demo/src/pages/components/combo-box/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component, computed, inject} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {WA_IS_MOBILE} from '@ng-web-apis/platform';
import {TUI_STRICT_MATCHER, type TuiContext, type TuiStringMatcher} from '@taiga-ui/cdk';
import {TuiDropdown, TuiFilterByInputPipe} from '@taiga-ui/core';
import {TUI_COUNTRIES, TuiChevron, TuiComboBox, TuiDataListWrapper} from '@taiga-ui/kit';
interface Country {
    id: string;
    name: string;
}
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [
        ReactiveFormsModule,
        TuiChevron,
        TuiComboBox,
        TuiDataListWrapper,
        TuiDemo,
        TuiDropdown,
        TuiFilterByInputPipe,
    ],
    templateUrl: './components-combo-box-apipreview.component.html',
    changeDetection,
})
export default class PageComponent extends Array {
    private readonly countriesI18n = inject(TUI_COUNTRIES);
    protected readonly routes = DemoRoute;
    protected readonly isMobile = inject(WA_IS_MOBILE);
    protected readonly examples = [
        'Basic',
        'Non-strict mode',
        'Client-side filtering',
        'Textfield customization',
        'Server-side filtering',
        'Items handlers',
        'Customize content',
        'With DataList',
        'Choose form control output',
        'Virtual scroll',
        'With DropdownMobile',
        'Override option component',
        'Override option handling',
    ];
    protected readonly control = new FormControl<Country | null>(null);
    protected readonly countries = computed(() =>
        Object.entries(this.countriesI18n()).map(([id, name]) => ({id, name})),
    );
    protected readonly matcherVariants: ReadonlyArray<TuiStringMatcher<Country>> = [
        TUI_STRICT_MATCHER,
        (item: Country, search: string) => item.id === search,
    ];
    protected matcher = this.matcherVariants[0]!;
    protected readonly textfieldContentVariants = [
        '',
        'TOP SECRET',
        ({$implicit: x}: TuiContext<any>) =>
            x.name
                .split(' ')
                .map((x: string) => '*'.repeat(x.length))
                .join(' '),
        ({$implicit: x}: TuiContext<any>) =>
            x?.name.includes('i') ? `->${x.name}<-` : x?.name,
    ];
    protected strict = true;
    protected readonly handler = (item: Country): boolean =>
        item.id.charCodeAt(1) % 3 === 0;
    constructor() {
        super();
    }
}
