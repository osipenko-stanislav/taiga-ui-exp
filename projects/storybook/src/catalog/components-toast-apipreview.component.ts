// Generated from demo/src/pages/components/toast/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton} from '@taiga-ui/core';
import {TUI_TOAST_OPTIONS, TuiToast} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiDemo, TuiToast],
    templateUrl: './components-toast-apipreview.component.html',
    changeDetection,
})
export default class Example {
    private readonly options = inject(TUI_TOAST_OPTIONS);
    protected readonly examples = [
        'Basic',
        'Customization',
        'Service',
        'Custom appearance',
    ];
    protected readonly toast = signal(false);
    protected readonly autoCloseVariants = [0, 3000, 5000, 1000, 500];
    protected readonly blockVariants = ['start', 'end'] as const;
    protected autoClose = this.options.autoClose;
    protected content = 'Notification';
    protected appearance = '';
    protected closable = this.options.closable;
    protected block = this.options.block;
    protected readonly routes = DemoRoute;
}
