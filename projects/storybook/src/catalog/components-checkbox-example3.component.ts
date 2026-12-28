// Generated from demo/src/pages/components/checkbox/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiCheckbox} from '@taiga-ui/core';
@Component({
    imports: [
        FormsModule,
        ReactiveFormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiCheckbox,
    ],
    templateUrl: './components-checkbox-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly questionTitles = [
        'What framework do you like?',
        'What library do you like?',
    ];
    protected readonly questions = [
        ['Angular', 'React', 'Vue'],
        ['Taiga UI', 'Material UI', 'PrimeNG'],
    ];
    protected currentQuestion = 0;
    protected results: boolean[][] = [];
    protected form = new FormGroup({
        0: new FormControl(true),
        1: new FormControl(false),
        2: new FormControl(),
    });
    protected nextQuestion(): void {
        this.currentQuestion++;
        this.results.push(Object.values(this.form.value).map(Boolean));
        this.form = new FormGroup({
            0: new FormControl(true),
            1: new FormControl(false),
            2: new FormControl(false),
        });
    }
}
