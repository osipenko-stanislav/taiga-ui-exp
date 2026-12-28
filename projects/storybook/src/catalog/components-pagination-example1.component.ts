// Generated from demo/src/pages/components/pagination/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTextfield} from '@taiga-ui/core';
import {TuiInputSlider, TuiPagination} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputSlider, TuiPagination, TuiTextfield],
    templateUrl: './components-pagination-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected length = 64;
    protected index = 10;
    protected goToPage(index: number): void {
        this.index = index;
        console.info('New page:', index);
    }
}
