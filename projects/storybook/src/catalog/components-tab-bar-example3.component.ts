// Generated from demo/src/pages/components/tab-bar/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTabBar} from '@taiga-ui/addon-mobile';
@Component({
    imports: [TuiTabBar],
    templateUrl: './components-tab-bar-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items = [
        {
            text: 'Home',
            icon: '@otus.outline.home-01-lined',
        },
        {
            text: 'Photos',
            icon: '@otus.outline.image-01-lined',
        },
        {
            text: 'Navigation',
            icon: '@otus.outline.marker-pin-01-lined',
        },
    ];
}
