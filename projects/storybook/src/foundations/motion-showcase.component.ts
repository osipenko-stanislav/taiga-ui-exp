import {OtusMotionDirective} from '@otus-ui/core';
import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {TuiButton, TuiDialog, TuiExpand} from '@taiga-ui/core';
import {TuiAccordion, TuiCopy, TuiTabs} from '@taiga-ui/kit';

@Component({
    selector: 'tui-motion-showcase',
    imports: [
        TuiAccordion,
        OtusMotionDirective,
        TuiButton,
        TuiCopy,
        TuiDialog,
        TuiExpand,
        TuiTabs,
    ],
    templateUrl: './motion-showcase.component.html',
    styleUrl: './motion-showcase.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiMotionShowcase {
    protected readonly activeTab = signal(0);
    protected readonly accordionOpen = signal(false);
    protected readonly dialogOpen = signal(false);
}
