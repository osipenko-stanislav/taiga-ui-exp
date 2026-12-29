import {Input} from '@angular/core';
import {Component, signal} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiMeter} from '@taiga-ui/kit';
@Component({
    imports: [TuiMeter],
    templateUrl: './components-meter-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Example {
    protected readonly min = signal('0');
    protected readonly max = signal('1');
    protected readonly low = signal('0');
    protected readonly high = signal('1');
    protected readonly optimum = signal('0.5');
    protected readonly value = signal('0');
    @Input('min') set minInput(value: string) {
        this.min.set(value);
    }
    @Input('max') set maxInput(value: string) {
        this.max.set(value);
    }
    @Input('low') set lowInput(value: string) {
        this.low.set(value);
    }
    @Input('high') set highInput(value: string) {
        this.high.set(value);
    }
    @Input('optimum') set optimumInput(value: string) {
        this.optimum.set(value);
    }
    @Input('value') set valueInput(value: string) {
        this.value.set(value);
    }
}
