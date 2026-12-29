import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiButton, type TuiSizeL} from '@taiga-ui/core';
import {TuiBlockStatus} from '@taiga-ui/layout';
@Component({
    imports: [TuiBlockStatus, OtusMotionDirective, TuiButton],
    templateUrl: './components-block-status-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Example {
    @Input() protected card = false;
    protected readonly sizes: TuiSizeL[] = ['l', 'm'];
    @Input() protected size = this.sizes[0] || 'l';
    protected readonly examples = [
        'Basic',
        'With actions',
        'Cards',
        'Customization',
        'Mobile',
        'Desktop medium',
        'Empty image block',
        'Empty description block',
    ];
}
