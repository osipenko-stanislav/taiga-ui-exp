import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiLineClamp} from '@taiga-ui/kit';
@Component({
    imports: [TuiLineClamp],
    templateUrl: './components-line-clamp-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    @Input() protected linesLimit = 1;
    @Input() protected lineHeight = 24;
    @Input() protected maxWidth = 100;
    protected content = '';
    @Input() protected showHint = true;
    protected readonly examples = [
        'Styles change',
        'Expanding',
        'Resize parent container',
        'Clamp inside dropdown',
        'Custom content workaround',
        'Virtual content',
        'Custom font-size and line-height',
    ];
    protected overflowing: unknown;
}
