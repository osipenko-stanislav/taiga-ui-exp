// Generated from demo/src/pages/components/icon/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon, tuiIconsProvider} from '@taiga-ui/core';
const mastercard = 'assets/taiga-ui/icons/outline/credit-card-01-lined.svg';
const heart = 'assets/taiga-ui/icons/outline/heart-lined.svg';
@Component({
    imports: [TuiIcon],
    templateUrl: './components-icon-example4.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiIconsProvider({
            '@otus.outline.heart-lined': heart,
            '@otus.outline.credit-card-01-lined': mastercard,
        }),
    ],
})
export default class Example {}
