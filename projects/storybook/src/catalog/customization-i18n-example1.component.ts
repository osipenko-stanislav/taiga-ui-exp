// Generated from demo/src/pages/customization/i18n/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiButton, TuiDropdown} from '@taiga-ui/core';
import {TuiLanguageSwitcherService} from '@taiga-ui/i18n';
import {TuiButtonSelect, TuiChevron, TuiDataListWrapper} from '@taiga-ui/kit';
@Component({
    selector: 'tui-i18n-example-1',
    imports: [
        FormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiButtonSelect,
        TuiChevron,
        TuiDataListWrapper,
        TuiDropdown,
    ],
    templateUrl: './customization-i18n-example1.component.html',
    changeDetection,
})
export default class Example {
    protected readonly switcher = inject(TuiLanguageSwitcherService);
    protected language = this.switcher.language;
    protected readonly languages = [
        'arabic',
        'belarusian',
        'chinese',
        'dutch',
        'english',
        'french',
        'german',
        'hebrew',
        'italian',
        'japanese',
        'kazakh',
        'korean',
        'lithuanian',
        'malay',
        'polish',
        'portuguese',
        'russian',
        'spanish',
        'turkish',
        'ukrainian',
        'vietnamese',
    ];
}
