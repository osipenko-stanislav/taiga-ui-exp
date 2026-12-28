// Generated from demo/src/pages/directives/fluid-typography/examples/3/index.ts. Edit the demo source instead.
import {Component, computed, inject, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInput} from '@taiga-ui/core';
import {
    TUI_FLUID_TYPOGRAPHY_OPTIONS,
    TuiFluidTypography,
    TuiInputRange,
} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiFluidTypography, TuiInput, TuiInputRange],
    templateUrl: './directives-fluid-typography-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly options = inject(TUI_FLUID_TYPOGRAPHY_OPTIONS);
    protected value = 'I am a very long value';
    protected readonly range = signal([this.options.min * 16, this.options.max * 16]);
    protected readonly scale = computed<[number, number]>(() => [
        (this.range()[0] ?? 0) / 16,
        (this.range()[1] ?? 0) / 16,
    ]);
}
