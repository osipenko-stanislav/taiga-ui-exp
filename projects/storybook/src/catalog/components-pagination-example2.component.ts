// Generated from demo/src/pages/components/pagination/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTextfield} from '@taiga-ui/core';
import {TuiInputSlider, TuiPagination} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputSlider, TuiPagination, TuiTextfield],
    templateUrl: './components-pagination-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected activePadding = 2;
}
