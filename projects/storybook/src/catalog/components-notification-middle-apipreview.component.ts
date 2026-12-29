import {Input} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {encapsulation} from '../example/compat';
import {TuiButton} from '@taiga-ui/core';
import {TuiNotificationMiddle} from '@taiga-ui/kit';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiNotificationMiddle],
    templateUrl: './components-notification-middle-apipreview.component.html',
    encapsulation,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = ['Default', 'Content', 'Transition', 'Service'];
    protected readonly open = signal(false);
    @Input() protected closable = false;
}
