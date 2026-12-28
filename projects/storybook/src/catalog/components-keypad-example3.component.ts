// Generated from demo/src/pages/components/keypad/examples/3/index.ts. Edit the demo source instead.
import {Component, computed, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiKeypad} from '@taiga-ui/addon-mobile';
import {TuiIcon} from '@taiga-ui/core';
const PIN_LENGTH = 4;
const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
@Component({
    imports: [TuiIcon, TuiKeypad],
    templateUrl: './components-keypad-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    // Positions are randomized on every clear — like PIN terminals that reshuffle the pad
    protected readonly digits = signal(this.shuffle());
    protected readonly pin = signal('');
    protected readonly masked = computed(() => '•'.repeat(this.pin().length));
    protected append(digit: string): void {
        if (this.pin().length < PIN_LENGTH) {
            this.pin.update((current) => `${current}${digit}`);
        }
    }
    protected backspace(): void {
        this.pin.update((current) => current.slice(0, -1));
    }
    protected clear(): void {
        this.pin.set('');
        this.digits.set(this.shuffle());
    }
    private shuffle(): string[] {
        // uniform shuffle: independent random key per digit, then sort by it
        return DIGITS.map((digit) => [Math.random(), digit] as const)
            .sort(([a], [b]) => a - b)
            .map(([, digit]) => digit);
    }
}
