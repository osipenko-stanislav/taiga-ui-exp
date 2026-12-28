// Generated from demo/src/pages/components/preview/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject, type TemplateRef, viewChild} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, type TuiDialogContext} from '@taiga-ui/core';
import {TuiPreview, TuiPreviewDialogService} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiPreview],
    templateUrl: './components-preview-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly previewDialogService = inject(TuiPreviewDialogService);
    protected readonly preview = viewChild<TemplateRef<TuiDialogContext>>('preview');
    protected show(): void {
        this.previewDialogService.open(this.preview() || '').subscribe();
    }
}
