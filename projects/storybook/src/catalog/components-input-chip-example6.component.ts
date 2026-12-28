// Generated from demo/src/pages/components/input-chip/examples/6/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {MaskitoDirective} from '@maskito/angular';
import {type MaskitoOptions} from '@maskito/core';
import {TuiInputChip} from '@taiga-ui/kit';
@Component({
    imports: [MaskitoDirective, ReactiveFormsModule, TuiInputChip],
    templateUrl: './components-input-chip-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl();
    protected readonly mask: MaskitoOptions = {mask: [/\d/, /\d/, /\d/]};
}
