// Generated from demo/src/pages/components/input-card/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputCard, TuiThumbnailCard} from '@taiga-ui/addon-commerce';
@Component({
    imports: [FormsModule, TuiInputCard, TuiThumbnailCard],
    templateUrl: './components-input-card-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected card = '1234123412341234';
}
