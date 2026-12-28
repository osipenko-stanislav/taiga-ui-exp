import {OtusMotionDirective} from '@otus-ui/core';
import {ChangeDetectionStrategy, Component, input, signal} from '@angular/core';
import {TuiButton, TuiInput, TuiTextfield} from '@taiga-ui/core';
import {TuiAccordion, TuiBadge} from '@taiga-ui/kit';

@Component({
    selector: 'otus-application-status-example',
    imports: [
        TuiAccordion,
        TuiBadge,
        OtusMotionDirective,
        TuiButton,
        TuiInput,
        TuiTextfield,
    ],
    templateUrl: './status.component.html',
    styleUrl: './status.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiApplicationStatusExample {
    public readonly variant = input<'one' | 'two' | 'none' | 'details' | 'step'>('two');
    protected readonly registered = signal(false);
    protected readonly details = signal(false);
    protected readonly editing = signal(false);
}
