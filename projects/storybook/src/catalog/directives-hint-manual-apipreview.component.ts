import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiButton, TuiHint} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiHint],
    templateUrl: './directives-hint-manual-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    @Input() protected show = false;
    protected sayHi(): void {
        console.info('Hi all!');
    }
}
