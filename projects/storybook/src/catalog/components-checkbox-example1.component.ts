// Generated from demo/src/pages/components/checkbox/examples/1/index.ts. Edit the demo source instead.
import {Component, type OnInit} from '@angular/core';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiPlatform} from '@taiga-ui/cdk';
import {TuiCheckbox, type TuiSizeS} from '@taiga-ui/core';
@Component({
    imports: [FormsModule, ReactiveFormsModule, TuiCheckbox, TuiPlatform],
    templateUrl: './components-checkbox-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example implements OnInit {
    protected readonly platforms: ReadonlyArray<'android' | 'ios' | 'web'> = [
        'web',
        'web',
        'ios',
        'android',
    ];
    protected readonly invalidTrue = new FormControl(true, () => ({invalid: true}));
    protected readonly invalidFalse = new FormControl(false, () => ({invalid: true}));
    public ngOnInit(): void {
        this.invalidTrue.markAsTouched();
        this.invalidFalse.markAsTouched();
    }
    protected getSize(first: boolean): TuiSizeS {
        return first ? 'm' : 's';
    }
}
