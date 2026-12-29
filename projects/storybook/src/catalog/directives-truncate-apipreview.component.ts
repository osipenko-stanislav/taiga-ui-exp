import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiTruncate} from '@taiga-ui/cdk';
import {TuiTitle} from '@taiga-ui/core';
@Component({
    imports: [TuiTitle, TuiTruncate],
    templateUrl: './directives-truncate-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    @Input() protected content = 'I am very very long text that gets truncated';
    @Input() protected lines = 1;
    @Input() protected padding = 16;
    @Input() protected fontSize = 16;
    protected wordBreakStyles = ['break-word', 'break-all', 'normal'];
    @Input() protected wordBreak = this.wordBreakStyles[0];
}
