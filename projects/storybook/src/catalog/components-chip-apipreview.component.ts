// Generated from demo/src/pages/components/chip/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {type TuiSizeXXS} from '@taiga-ui/core';
import {TuiChip} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    selector: 'example-chip',
    imports: [TuiChip, TuiDemo],
    templateUrl: './components-chip-apipreview.component.html',
    changeDetection,
})
export default class Example {
    protected readonly examples = [
        'Basic',
        'Sizes and content',
        'Interactive',
        'Use cases',
        'Auto color',
        'Fade in complex designs',
    ];
    protected readonly sizes: readonly TuiSizeXXS[] = ['xxs', 'xs', 's', 'm'];
    protected size = this.sizes[2]!;
}
