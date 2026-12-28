// Generated from demo/src/pages/components/block-status/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton, type TuiSizeL} from '@taiga-ui/core';
import {TuiBlockStatus} from '@taiga-ui/layout';
@Component({
    imports: [TuiBlockStatus, OtusMotionDirective, TuiButton, TuiDemo],
    templateUrl: './components-block-status-apipreview.component.html',
    changeDetection,
})
export default class Example {
    protected card = false;
    protected readonly sizes: TuiSizeL[] = ['l', 'm'];
    protected size = this.sizes[0] || 'l';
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
