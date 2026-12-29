import {Input} from '@angular/core';
import {Component, type TemplateRef, viewChild} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiValidationError} from '@taiga-ui/cdk';
import {TuiError} from '@taiga-ui/core';
@Component({
    imports: [TuiError],
    templateUrl: './components-error-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly errorContent = viewChild<TemplateRef<unknown>>('errorContent');
    protected readonly examples = [
        'Basic',
        'DI',
        'Template',
        'Array',
        'Asynchronous',
        'Pipe',
        'Component',
        'Initially touched',
    ];
    protected readonly errorVariants: readonly string[] = [
        'Error as string',
        'Error as HTML content',
    ];
    @Input() protected selectedError = this.errorVariants[0]!;
    protected get error(): TuiValidationError | string | null {
        return this.selectedError === this.errorVariants[1]
            ? new TuiValidationError(this.errorContent())
            : this.selectedError;
    }
}
