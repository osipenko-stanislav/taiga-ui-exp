// Generated from demo/src/pages/components/tab-bar/examples/7/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTabBar} from '@taiga-ui/addon-mobile';
import {TuiNotificationService} from '@taiga-ui/core';
interface Item {
    badge?: number;
    icon: string;
    text: string;
}
@Component({
    selector: 'tui-tab-bar-example-liquid-android',
    imports: [TuiTabBar],
    templateUrl: './components-tab-bar-example7.component.html',
    encapsulation,
    changeDetection,
    host: {
        '[attr.data-platform]': '"android"',
        // Not required if `provideTaiga({apis: {liquidGlass: true}})` is already set up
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
