import {Input} from '@angular/core';
import {Component, signal} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiKeypad} from '@taiga-ui/addon-mobile';
import {TuiIcon} from '@taiga-ui/core';
@Component({
    imports: [TuiIcon, TuiKeypad],
    templateUrl: './components-keypad-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly examples = [
        'Basic keypad',
        'Custom keys',
        'Shuffled PIN',
        'Collapsible',
        'Calculator',
    ];
    protected readonly digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
    @Input() protected columns = 3;
    protected readonly columnsVariants = [3, 4];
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
