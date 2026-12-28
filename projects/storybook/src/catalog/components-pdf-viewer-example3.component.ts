// Generated from demo/src/pages/components/pdf-viewer/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject, signal} from '@angular/core';
import {DomSanitizer} from '@angular/platform-browser';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {WA_IS_MOBILE} from '@ng-web-apis/platform';
import {TuiButton, TuiDialog, TuiLoader, TuiTitle} from '@taiga-ui/core';
import {TuiBlockStatus, TuiPdfViewer} from '@taiga-ui/layout';
@Component({
    imports: [
        TuiBlockStatus,
        OtusMotionDirective,
        TuiButton,
        TuiDialog,
        TuiLoader,
        TuiPdfViewer,
        TuiTitle,
    ],
    templateUrl: './components-pdf-viewer-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly sanitizer = inject(DomSanitizer);
    protected readonly isMobile = inject(WA_IS_MOBILE);
    protected readonly pdf = '/assets/media/taiga.pdf';
    protected open = false;
    protected readonly url = this.sanitizer.bypassSecurityTrustResourceUrl(
        'https://app.embedpdf.com/',
    );
    protected readonly loading = signal(true);
    protected readonly error = signal(false);
    protected openPdf(): void {
        this.open = true;
        this.load();
    }
    protected load(): void {
        this.loading.set(true);
        setTimeout(() => {
            this.loading.set(false);
            this.error.set(Math.random() <= 0.5);
        }, 1000);
    }
}
