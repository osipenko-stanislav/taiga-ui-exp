// Generated from demo/src/pages/components/notification/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {
    TUI_NOTIFICATION_OPTIONS,
    TuiButton,
    TuiNotificationService,
    TuiTitle,
} from '@taiga-ui/core';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [OtusMotionDirective, TuiButton, TuiDemo, TuiTitle],
    templateUrl: './components-notification-apipreview.component.html',
    changeDetection,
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
    public icon = this.options.icon;
    public closable = true;
    public label = '';
    public autoClose = 0;
    public block = this.blockVariants[0];
    public inline = this.inlineVariants[2];
}
