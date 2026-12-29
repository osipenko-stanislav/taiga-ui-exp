import {TuiLink} from '@taiga-ui/core';
import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiIcon, TuiTitle} from '@taiga-ui/core';
import {TuiPush} from '@taiga-ui/kit';
@Component({
    imports: [TuiLink, OtusMotionDirective, TuiButton, TuiIcon, TuiPush, TuiTitle],
    templateUrl: './components-push-apipreview.component.html',
    encapsulation,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = ['Basic', 'Service', 'Directive'];
    @Input() protected heading = '';
    @Input() protected type = '';
    @Input() protected lines = 2;
    protected readonly timestampVars = ['', 'A moment ago', 123456789];
    @Input() protected timestamp = this.timestampVars[0]!;
    protected closed: unknown;
}
