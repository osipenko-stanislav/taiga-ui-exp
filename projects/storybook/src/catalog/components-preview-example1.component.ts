// Generated from demo/src/pages/components/preview/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject, type TemplateRef, viewChild} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiClamp, TuiSwipe, type TuiSwipeEvent} from '@taiga-ui/cdk';
import {TuiButton, type TuiDialogContext, TuiNotificationService} from '@taiga-ui/core';
import {TuiPreview, TuiPreviewDialogService} from '@taiga-ui/kit';
import {type PolymorpheusContent, PolymorpheusOutlet} from '@taiga-ui/polymorpheus';
@Component({
    imports: [PolymorpheusOutlet, OtusMotionDirective, TuiButton, TuiPreview, TuiSwipe],
    templateUrl: './components-preview-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly previewService = inject(TuiPreviewDialogService);
    private readonly alerts = inject(TuiNotificationService);
    protected readonly preview = viewChild<TemplateRef<TuiDialogContext>>('preview');
    protected readonly contentSample =
        viewChild<TemplateRef<Record<string, unknown>>>('contentSample');
    protected index = 0;
    protected length = 2;
    protected titles = ['Transaction cert.jpg', 'My face.jpg'];
    protected get previewContent(): PolymorpheusContent {
        const content = this.contentSample();
        return this.index === 0 && content
            ? content
            : 'https://avatars.githubusercontent.com/u/10106368';
    }
    protected show(): void {
        this.previewService.open(this.preview() || '').subscribe({
            complete: () => console.info('complete'),
        });
    }
    protected download(): void {
        this.alerts.open('Downloading...').subscribe();
    }
    protected delete(): void {
        this.alerts.open('Deleting...').subscribe();
    }
    protected onSwipe(swipe: TuiSwipeEvent): void {
        if (swipe.direction === 'left') {
            this.index = tuiClamp(this.index + 1, 0, this.length - 1);
        }
        if (swipe.direction === 'right') {
            this.index = tuiClamp(this.index - 1, 0, this.length - 1);
        }
    }
}
