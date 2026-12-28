// Generated from demo/src/pages/directives/truncate/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiTruncate} from '@taiga-ui/cdk';
import {TuiTitle} from '@taiga-ui/core';
@Component({
    imports: [TuiDemo, TuiTitle, TuiTruncate],
    templateUrl: './directives-truncate-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected content = 'I am very very long text that gets truncated';
    protected lines = 1;
    protected padding = 16;
    protected fontSize = 16;
    protected wordBreakStyles = ['break-word', 'break-all', 'normal'];
    protected wordBreak = this.wordBreakStyles[0];
}
