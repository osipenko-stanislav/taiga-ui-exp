import {TuiNotification} from '@taiga-ui/core';
import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {
    TUI_NOTIFICATION_OPTIONS,
    TuiButton,
    TuiNotificationService,
    TuiTitle,
} from '@taiga-ui/core';
@Component({
    imports: [TuiNotification, OtusMotionDirective, TuiButton, TuiTitle],
    templateUrl: './components-notification-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly notifications = inject(TuiNotificationService);
    protected readonly options = inject(TUI_NOTIFICATION_OPTIONS);
    protected readonly sizes = ['s', 'm', 'l'] as const;
    protected readonly icons = [this.options.icon, '@otus.outline.clock-lined', ''];
    protected readonly autoCloseVariants = [0, 3000, 5000, 1000, 500];
    protected readonly inlineVariants = ['start', 'center', 'end'] as const;
    protected readonly blockVariants = ['start', 'end'] as const;
    protected readonly examples = [
        'Basic',
        'Options',
        'Interactive',
        'Directive',
        'Service',
    ];
    public size = this.options.size;
    @Input() public icon = this.options.icon;
    public closable = true;
    public label = '';
    public autoClose = 0;
    @Input() public block = this.blockVariants[0];
    @Input() public inline = this.inlineVariants[2];
    @Input() appearance = 'primary';
}
