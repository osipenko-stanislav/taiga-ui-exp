// Generated from demo/src/pages/components/switch/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiSwitch, tuiSwitchOptionsProvider} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiSwitch],
    templateUrl: './components-switch-example2.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiSwitchOptionsProvider({showIcons: false, appearance: () => 'primary'}),
    ],
})
export default class Example {
    protected value = false;
}
