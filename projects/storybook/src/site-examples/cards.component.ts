import {OtusMotionDirective} from '@otus-ui/core';
import {NgTemplateOutlet} from '@angular/common';
import {ChangeDetectionStrategy, Component, input, signal} from '@angular/core';
import {TuiButton, TuiIcon, TuiLink} from '@taiga-ui/core';
import {TuiBadge} from '@taiga-ui/kit';

@Component({
    selector: 'otus-site-card-example',
    imports: [
        NgTemplateOutlet,
        TuiBadge,
        OtusMotionDirective,
        TuiButton,
        TuiIcon,
        TuiLink,
    ],
    templateUrl: './cards.component.html',
    styleUrl: './cards.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiSiteCardExample {
    public readonly variant = input<
        | 'event'
        | 'event-summary'
        | 'event-title'
        | 'actions'
        | 'course'
        | 'profile'
        | 'basic'
        | 'benefit'
        | 'roadmap'
        | 'stretch'
    >('event');
    public readonly appearance = input<'plain' | 'border' | 'line'>('plain');
    public readonly profileSize = input<'regular' | 'wide'>('regular');
    public readonly profileTitleOnly = input(false);
    protected readonly registered = signal(false);
}
