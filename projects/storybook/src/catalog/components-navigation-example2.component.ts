// Generated from demo/src/pages/components/navigation/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiThemeColorService} from '@taiga-ui/addon-mobile';
import {
    TUI_DARK_MODE,
    TuiButton,
    TuiDataList,
    TuiDropdown,
    TuiLink,
    TuiTitle,
} from '@taiga-ui/core';
import {TuiAvatar, TuiChevron, TuiFade, TuiSwitch, TuiTabs} from '@taiga-ui/kit';
import {TuiCardLarge, TuiHeader, TuiList, TuiNavigation} from '@taiga-ui/layout';
@Component({
    imports: [
        FormsModule,
        TuiAvatar,
        OtusMotionDirective,
        TuiButton,
        TuiCardLarge,
        TuiChevron,
        TuiDataList,
        TuiDropdown,
        TuiFade,
        TuiHeader,
        TuiLink,
        TuiList,
        TuiNavigation,
        TuiSwitch,
        TuiTabs,
        TuiTitle,
    ],
    templateUrl: './components-navigation-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly theme = inject(TuiThemeColorService);
    protected readonly dark = inject(TUI_DARK_MODE);
    protected color = false;
    protected onColor(color: boolean): void {
        this.theme.color = color ? 'purple' : 'black';
    }
}
