import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject, type TemplateRef} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiAutoFocus} from '@taiga-ui/cdk';
import {
    TUI_DIALOG_OPTIONS,
    TuiButton,
    type TuiDialogContext,
    TuiDialogService,
    TuiInput,
    TuiNotificationService,
} from '@taiga-ui/core';
import {TuiForm} from '@taiga-ui/layout';
import {switchMap} from 'rxjs';
@Component({
    imports: [TuiAutoFocus, OtusMotionDirective, TuiButton, TuiForm, TuiInput],
    templateUrl: './components-dialog-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page extends Array {
    private readonly alerts = inject(TuiNotificationService);
    private readonly dialogs = inject(TuiDialogService);
    private readonly options = inject(TUI_DIALOG_OPTIONS);
    protected readonly examples = [
        'String',
        'Directive',
        'Component',
        'Confirmation',
        'Closing',
        'Fullscreen',
        'Customization',
        'Content width',
    ];
    @Input() protected data = 'Data';
    @Input() protected label = 'Label';
    protected closable = this.options.closable;
    protected required = this.options.required;
    protected dismissible = this.options.dismissible;
    protected readonly appearances = ['taiga', 'fullscreen'] as const;
    @Input() protected appearance = this.options.appearance;
    protected readonly sizes = ['s', 'm', 'l'] as const;
    protected size = this.options.size;
    protected showDialog(content: TemplateRef<TuiDialogContext<number, number>>): void {
        const {data, label, required, closable, dismissible, size, appearance} = this;
        this.dialogs
            .open<string>(content, {
                data,
                label,
                required,
                closable,
                dismissible,
                size,
                appearance,
            })
            .pipe(switchMap((response) => this.alerts.open(response)))
            .subscribe();
    }
    constructor() {
        super();
    }
}
