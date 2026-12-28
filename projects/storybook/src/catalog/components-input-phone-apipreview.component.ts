// Generated from demo/src/pages/components/input-phone/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiInputPhone} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [ReactiveFormsModule, TuiDemo, TuiInputPhone],
    templateUrl: './components-input-phone-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected phoneMasks = [
        '+7 (###) ###-##-##',
        '+850 (####)-#############',
        '+1 ### ###-####',
    ];
    protected filler = '';
    protected phoneMask = this.phoneMasks[0]!;
    public control = new FormControl('', [Validators.required, Validators.minLength(12)]);
    public readonly examples = [
        'Basic',
        'With autocomplete',
        'Value transformer',
        'With flag',
    ];
}
