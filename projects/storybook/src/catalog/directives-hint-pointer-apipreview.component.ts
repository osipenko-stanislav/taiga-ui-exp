import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiHint} from '@taiga-ui/core';
@Component({
    imports: [TuiHint],
    templateUrl: './directives-hint-pointer-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    @Input() protected showDelay = 0;
    @Input() protected hideDelay = 0;
}
