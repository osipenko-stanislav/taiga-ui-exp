// Generated from demo/src/pages/directives/active-zone/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiActiveZone} from '@taiga-ui/cdk';
import {TuiButton, TuiInput} from '@taiga-ui/core';
@Component({
    imports: [
        ReactiveFormsModule,
        TuiActiveZone,
        OtusMotionDirective,
        TuiButton,
        TuiInput,
    ],
    templateUrl: './directives-active-zone-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl('');
    protected childActive = false;
    protected parentActive = false;
    protected items = [1, 2, 3];
    protected onParentActiveZone(active: boolean): void {
        this.parentActive = active;
    }
    protected onChildActiveZone(active: boolean): void {
        this.childActive = active;
    }
    protected onClick(el: HTMLInputElement): void {
        el.focus();
    }
}
