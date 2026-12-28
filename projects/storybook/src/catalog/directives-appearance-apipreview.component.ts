// Generated from demo/src/pages/directives/appearance/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton, type TuiInteractiveState} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiDemo],
    templateUrl: './directives-appearance-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected examples = ['Basic', 'Custom', 'Checkbox', 'Bundled'];
    protected descriptions = [
        'Interactive elements react to pointer natively but you can override state with inputs',
        'Use LESS or SCSS mixins to create your own appearances in global styles',
        'You can use it on input[type="checkbox"] to create a custom toggle component easily',
        'You can create your own appearances or use one of the bundled options',
    ];
    protected appearances = ['primary', 'secondary', 'flat'];
    protected appearance = this.appearances[0]!;
    protected states: readonly TuiInteractiveState[] = ['hover', 'active', 'disabled'];
    protected state: TuiInteractiveState | null = null;
    protected focus: boolean | null = null;
}
