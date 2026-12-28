// Generated from demo/src/pages/customization/appearances/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {
    ChangeDetectionStrategy,
    Component,
    signal,
    ViewEncapsulation,
} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {
    TuiButton,
    tuiButtonOptionsProvider,
    TuiCheckbox,
    tuiCheckboxOptionsProvider,
    TuiInput,
    tuiTextfieldOptionsProvider,
} from '@taiga-ui/core';
@Component({
    selector: 'tui-wrapper-example-1',
    imports: [FormsModule, OtusMotionDirective, TuiButton, TuiCheckbox, TuiInput],
    templateUrl: './customization-appearances-example1.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [
        tuiButtonOptionsProvider({appearance: 'material-button', size: 's'}),
        tuiCheckboxOptionsProvider({appearance: () => 'material-checkbox'}),
        tuiTextfieldOptionsProvider({
            appearance: signal('material-textfield'),
            cleaner: signal(false),
        }),
    ],
})
export default class Example {
    protected value = '';
    protected checkbox = false;
}
