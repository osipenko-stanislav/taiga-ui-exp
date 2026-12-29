import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiTitle} from '@taiga-ui/core';
import {TuiCompass} from '@taiga-ui/kit';
@Component({
    imports: [TuiCompass, TuiTitle],
    templateUrl: './components-compass-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected colorVariants = [
        '#428bf9',
        'rgb(234, 56, 24)',
        'var(--tui-status-positive)',
        '',
    ];
    @Input() protected color = this.colorVariants[0]!;
    @Input() protected degrees = 90;
    public readonly examples = ['Basic', 'Direction'];
}
