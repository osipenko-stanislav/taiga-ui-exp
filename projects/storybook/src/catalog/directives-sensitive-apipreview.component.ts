import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiSensitive} from '@taiga-ui/kit';
@Component({
    imports: [TuiSensitive],
    templateUrl: './directives-sensitive-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    @Input() protected sensitive = true;
    protected readonly examples = ['Basic', 'Components'];
}
