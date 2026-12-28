// Generated from demo/src/pages/components/keypad/examples/2/index.ts. Edit the demo source instead.
import {Component, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiKeypad} from '@taiga-ui/addon-mobile';
import {TuiIcon} from '@taiga-ui/core';
@Component({
    imports: [TuiIcon, TuiKeypad],
    templateUrl: './components-keypad-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
    protected readonly value = signal('');
    protected append(digit: string): void {
        this.value.update((current) => `${current}${digit}`);
    }
    protected backspace(): void {
        this.value.update((current) => current.slice(0, -1));
    }
    protected clear(): void {
        this.value.set('');
    }
}
