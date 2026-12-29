import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {type TuiHorizontalDirection, type TuiVerticalDirection} from '@taiga-ui/core';
import {TuiComment} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiComment],
    templateUrl: './components-comment-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = ['Basic', 'Customization'];
    protected readonly directions: ReadonlyArray<
        TuiHorizontalDirection | TuiVerticalDirection | ''
    > = ['', 'top', 'bottom', 'start', 'end'];
    @Input() protected direction: TuiHorizontalDirection | TuiVerticalDirection | '' =
        'top';
}
