// Generated from demo/src/pages/components/card-medium/examples/7/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiThumbnailCard} from '@taiga-ui/addon-commerce';
import {TuiRipple} from '@taiga-ui/addon-mobile';
import {TuiFade} from '@taiga-ui/kit';
import {TuiCardMedium} from '@taiga-ui/layout';
@Component({
    imports: [FormsModule, TuiCardMedium, TuiFade, TuiRipple, TuiThumbnailCard],
    templateUrl: './components-card-medium-example7.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected value = 0;
}
