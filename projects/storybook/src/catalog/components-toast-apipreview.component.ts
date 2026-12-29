import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject, signal} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiButton} from '@taiga-ui/core';
import {TUI_TOAST_OPTIONS, TuiToast} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiToast],
    templateUrl: './components-toast-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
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
    @Input() protected autoClose = this.options.autoClose;
    protected content = 'Notification';
    @Input() protected appearance = '';
    @Input() protected closable = this.options.closable;
    @Input() protected block = this.options.block;
}
