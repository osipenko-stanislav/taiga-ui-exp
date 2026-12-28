// Generated from demo/src/pages/components/input-inline/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiInputInline} from '@taiga-ui/kit';
@Component({
    imports: [ReactiveFormsModule, OtusMotionDirective, TuiButton, TuiInputInline],
    templateUrl: './components-input-inline-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected form = new FormGroup({
        testValue1: new FormControl('Hello 1'),
        testValue2: new FormControl('Hello 2'),
        testValue3: new FormControl('Hello 3'),
        testValue4: new FormControl(''),
    });
    protected get toggleContent(): string {
        return this.form.disabled ? 'enable (allow editing)' : 'disable';
    }
    protected get input4Empty(): boolean {
        return this.form.get('testValue4')!.value === '';
    }
    protected onToggleClick(): void {
        if (this.form.disabled) {
            this.form.enable();
        } else {
            this.form.disable();
        }
    }
}
