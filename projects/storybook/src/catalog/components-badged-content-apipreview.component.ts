import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiTitle} from '@taiga-ui/core';
import {TuiAvatar, TuiBadgedContent, TuiBadgeNotification} from '@taiga-ui/kit';
@Component({
    imports: [TuiAvatar, TuiBadgedContent, TuiBadgeNotification, TuiTitle],
    templateUrl: './components-badged-content-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Example {
    protected radiusVariants = ['0.75rem', '50%'];
    @Input() protected radius = this.radiusVariants[0]!;
    protected readonly examples = [
        'Basic',
        'Rounded content',
        'With different components',
        'With image',
    ];
}
