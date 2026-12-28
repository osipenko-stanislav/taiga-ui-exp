import {Component} from '@angular/core';
import {changeDetection} from '@demo/emulate/change-detection';
import {encapsulation} from '@demo/emulate/encapsulation';
import {TuiIcon, tuiIconsProvider} from '@taiga-ui/core';

const mastercard = 'assets/taiga-ui/icons/outline/credit-card-01-lined.svg';
const heart = 'assets/taiga-ui/icons/outline/heart-lined.svg';

@Component({
    imports: [TuiIcon],
    templateUrl: './index.html',
    styleUrl: './index.less',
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
