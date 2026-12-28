// Generated from demo/src/pages/components/input-chip/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiInputChip} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [ReactiveFormsModule, TuiDemo, TuiInputChip],
    templateUrl: './components-input-chip-apipreview.component.html',
    encapsulation,
    changeDetection,
})
export default class PageComponent {
    protected readonly routes = DemoRoute;
    protected readonly control = new FormControl();
    protected unique = true;
    protected separator = ',';
    protected readonly examples = [
        'Basic',
        'Chips',
        'Disabled items',
        'MultiSelect',
        'Customization',
        'Mask',
        'Direction',
        'Mobile',
        'Table',
        'Virtual scroll',
        'Stringify',
    ];
}
