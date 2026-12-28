// Generated from demo/src/pages/components/slides/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject, TemplateRef, viewChild} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {WA_IS_MOBILE} from '@ng-web-apis/platform';
import {TuiSheetDialogService} from '@taiga-ui/addon-mobile';
import {TuiButton, TuiCell, TuiDialogService, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar, TuiProgressBar} from '@taiga-ui/kit';
import {
    TuiAppBar,
    TuiCard,
    TuiFloatingContainer,
    TuiHeader,
    TuiSlides,
} from '@taiga-ui/layout';
@Component({
    imports: [
        TuiAppBar,
        TuiAvatar,
        OtusMotionDirective,
        TuiButton,
        TuiCard,
        TuiCell,
        TuiFloatingContainer,
        TuiHeader,
        TuiProgressBar,
        TuiSlides,
        TuiTitle,
    ],
    templateUrl: './components-slides-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly template = viewChild(TemplateRef);
    private readonly dialogs = inject(WA_IS_MOBILE)
        ? inject(TuiSheetDialogService)
        : inject(TuiDialogService);
    protected step = 1;
    protected direction = 0;
    protected onClick(): void {
        this.step = 1;
        this.direction = 0;
        this.dialogs.open(this.template(), {appearance: 'fullscreen'}).subscribe();
    }
    protected onStep(step: number): void {
        this.direction = step;
        this.step += step;
    }
}
