import {Input} from '@angular/core';
import {ChangeDetectionStrategy, Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {TuiSlider, TuiTitle} from '@taiga-ui/core';
@Component({
    imports: [ReactiveFormsModule, TuiSlider, TuiTitle],
    templateUrl: './components-slider-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = [
        'Size',
        'Colors',
        'Segments',
        'Disabled',
        'KeySteps',
        'Complex',
        'Vertical',
    ];
    protected readonly segmentsVariants = [1, 5, 3, [0.2, 0.5], [0.1, 0.3]];
    protected readonly control = new FormControl(1);
    @Input() protected max = 5;
    @Input() protected min = 0;
    @Input() protected step = 1;
    @Input() protected segments: number[] | number = this.max;
    @Input() protected thumbSize = 12;
    protected get disabled(): boolean {
        return this.control.disabled;
    }
    protected set disabled(value: boolean) {
        if (value) {
            this.control.disable();
            return;
        }
        this.control.enable();
    }
}
