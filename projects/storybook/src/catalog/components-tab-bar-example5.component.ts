// Generated from demo/src/pages/components/tab-bar/examples/5/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTabBar} from '@taiga-ui/addon-mobile';
import {TUI_PLATFORM} from '@taiga-ui/cdk';
import {TUI_LIQUID_GLASS, TuiNotificationService} from '@taiga-ui/core';
interface Item {
    badge?: number;
    icon: string;
    text: string;
}
@Component({
    selector: 'tui-tab-bar-example-liquid',
    imports: [TuiTabBar],
    templateUrl: './components-tab-bar-example5.component.html',
    encapsulation,
    changeDetection,
    providers: [
        // Not required if `provideTaiga({apis: {liquidGlass: true}})` is already set up
        {provide: TUI_LIQUID_GLASS, useValue: true},
        {provide: TUI_PLATFORM, useValue: 'ios'},
    ],
    host: {
        '[attr.data-platform]': '"ios"',
        '[class.tui-liquid-glass]': 'true',
    },
})
export default class Example {
    private readonly alerts = inject(TuiNotificationService);
    protected activeItemIndex = 1;
    protected readonly items = [
        {
            text: 'Favorites',
            icon: '@otus.outline.heart-lined',
            badge: 3,
        },
        {
            text: 'Calls',
            icon: '@otus.outline.phone-lined',
            badge: 1234,
        },
        {
            text: 'Profile',
            icon: '@otus.outline.user-01-lined',
        },
    ];
    protected onClick(item: Item): void {
        item.badge = 0;
        this.alerts.open(this.activeItemIndex, {label: item.text}).subscribe();
    }
}
