// Generated from demo/src/pages/components/comment/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {type TuiHorizontalDirection, type TuiVerticalDirection} from '@taiga-ui/core';
import {TuiComment} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiComment, TuiDemo],
    templateUrl: './components-comment-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected readonly examples = ['Basic', 'Customization'];
    protected readonly directions: ReadonlyArray<
        TuiHorizontalDirection | TuiVerticalDirection | ''
    > = ['', 'top', 'bottom', 'start', 'end'];
    protected direction: TuiHorizontalDirection | TuiVerticalDirection | '' = 'top';
}
