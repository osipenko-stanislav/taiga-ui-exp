import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {TuiPlatform} from '@taiga-ui/cdk';
import {TuiIcon, type TuiSizeS, type TuiSizeXL} from '@taiga-ui/core';
import {TuiBadge, TuiFade, TuiStatus} from '@taiga-ui/kit';

export type TuiBadgeStorySize = TuiSizeS | TuiSizeXL;
export type TuiBadgeStoryAppearance =
    | ''
    | 'accent'
    | 'custom'
    | 'info'
    | 'negative'
    | 'neutral'
    | 'positive'
    | 'primary'
    | 'warning';
export type TuiBadgeStoryExample =
    'basic' | 'content' | 'customization' | 'long' | 'options' | 'playground' | 'sizes';

@Component({
    selector: 'storybook-badge',
    imports: [TuiBadge, TuiFade, TuiIcon, TuiPlatform, TuiStatus],
    templateUrl: './badge.component.html',
    styleUrl: './badge.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '[class.example-customization]': "example() === 'customization'",
        '[class.example-long]': "example() === 'long'",
        '[class.example-sizes]': "example() === 'sizes'",
    },
})
export class TuiBadgeStory {
    public readonly label = input('Taiga UI');
    public readonly appearance = input<TuiBadgeStoryAppearance>('');
    public readonly size = input<TuiBadgeStorySize>('m');
    public readonly iconStart = input('');
    public readonly example = input<TuiBadgeStoryExample>('playground');
}
