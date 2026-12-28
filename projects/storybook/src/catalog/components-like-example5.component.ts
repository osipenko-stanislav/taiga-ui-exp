// Generated from demo/src/pages/components/like/examples/5/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiLike} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, ReactiveFormsModule, OtusMotionDirective, TuiButton, TuiLike],
    templateUrl: './components-like-example5.component.html',
    styles: ':host { display: flex; column-gap: 3rem; justify-content: space-between; flex-wrap: wrap; }',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected liked = false;
    protected likeForm = new FormGroup({liked: new FormControl(false)});
    protected changeValue(): void {
        this.liked = !this.liked;
        this.likeForm.setValue({liked: !this.likeForm.value.liked});
    }
}
