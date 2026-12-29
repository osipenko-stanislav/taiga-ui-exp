import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiMessage} from '@taiga-ui/kit';
@Component({
    imports: [TuiMessage],
    templateUrl: './components-message-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Example {
    protected readonly examples = [
        'Basic',
        'Custom color',
        'With link',
        'Chat messages',
        'Inside cells',
    ];
    @Input() appearance = 'primary';
}
