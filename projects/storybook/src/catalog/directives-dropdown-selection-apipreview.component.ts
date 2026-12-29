import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiButton, TuiDropdown} from '@taiga-ui/core';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiDropdown],
    templateUrl: './directives-dropdown-selection-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected positionVariants = ['selection', 'word', 'tag'] as const;
    @Input() protected position: 'selection' | 'tag' | 'word' = this.positionVariants[0];
}
