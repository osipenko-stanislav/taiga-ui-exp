import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {type TuiSizeL, type TuiSizeS, TuiTitle} from '@taiga-ui/core';
import {TuiBlock, TuiSwitch} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiBlock, TuiSwitch, TuiTitle],
    templateUrl: './components-block-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Example {
    protected readonly examples = ['Sizes', 'Groups', 'Custom'];
    protected readonly sizes: ReadonlyArray<TuiSizeL | TuiSizeS> = ['s', 'm', 'l'];
    protected readonly appearances = ['outline-grayscale', 'secondary'];
    protected value = false;
    @Input() protected size = this.sizes[2]!;
    @Input() appearance = 'primary';
    @Input() iconEnd = '';
    @Input() iconStart = '';
}
