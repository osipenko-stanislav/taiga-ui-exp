import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiButton, type TuiHorizontalDirection, TuiPopup, TuiTitle} from '@taiga-ui/core';
import {TuiDrawer} from '@taiga-ui/kit';
import {TuiHeader} from '@taiga-ui/layout';
@Component({
    imports: [
        ReactiveFormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiDrawer,
        TuiHeader,
        TuiPopup,
        TuiTitle,
    ],
    templateUrl: './components-drawer-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = ['Full', 'Modal'];
    protected readonly directionVariants: readonly TuiHorizontalDirection[] = [
        'start',
        'end',
    ];
    protected readonly open = signal(false);
    @Input() protected overlay = false;
    @Input() protected direction: TuiHorizontalDirection = 'end';
    public onClose(): void {
        this.open.set(false);
    }
}
