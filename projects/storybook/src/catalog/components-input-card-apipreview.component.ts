// Generated from demo/src/pages/components/input-card/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiInputCard} from '@taiga-ui/addon-commerce';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [FormsModule, ReactiveFormsModule, TuiDemo, TuiInputCard],
    templateUrl: './components-input-card-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected card = '';
    protected readonly examples = ['Form', 'Card'];
}
