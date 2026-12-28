// Generated from demo/src/pages/components/tooltip/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiIcon, type TuiSizeS} from '@taiga-ui/core';
import {TuiTooltip} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [TuiDemo, TuiIcon, TuiTooltip],
    templateUrl: './components-tooltip-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected readonly examples = [
        'Basic',
        'Custom host',
        'Repeating template',
        'Options',
        'Visibility',
    ];
    protected readonly sizeVariants: readonly TuiSizeS[] = ['s', 'm'];
    protected size: TuiSizeS = 'm';
    protected content = 'Tooltip text';
}
