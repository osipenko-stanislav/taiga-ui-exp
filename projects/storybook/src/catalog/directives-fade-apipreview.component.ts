import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiFade} from '@taiga-ui/kit';
@Component({
    imports: [TuiFade],
    templateUrl: './directives-fade-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = [
        'Basic',
        'Multiline',
        'Vertical',
        'Hyphens',
        'InputChip',
    ];
    @Input() protected lineHeight = '100%';
    @Input() protected size = '1.5em';
    @Input() protected offset = '0em';
}
