// Generated from demo/src/pages/components/group/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton, TuiGroup, type TuiOrientation, type TuiSizeL} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiDemo, TuiGroup],
    templateUrl: './components-group-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected rounded = true;
    protected collapsed = false;
    protected readonly examples = [
        'Inputs',
        'ButtonGroup',
        'Vertical group',
        'Directive',
    ];
    protected readonly orientationVariants: readonly TuiOrientation[] = [
        'horizontal',
        'vertical',
    ];
    protected orientation = this.orientationVariants[0]!;
    protected readonly sizeVariants: readonly TuiSizeL[] = ['m', 'l'];
    protected size = this.sizeVariants[1]!;
    protected readonly routes = DemoRoute;
}
