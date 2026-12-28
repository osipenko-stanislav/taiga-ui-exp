import {ChangeDetectionStrategy, Component, computed, input} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {OtusMotionDirective, type OtusMotionSetting} from '@otus-ui/core';
import {TuiButton, TuiCheckbox} from '@taiga-ui/core';

type Setting = OtusMotionSetting | 'inherit';
type Example = 'global' | 'region' | 'nested' | 'button' | 'unsupported';

function override(value: Setting): OtusMotionSetting | null {
    return value === 'inherit' ? null : value;
}

function attribute(value: Setting): string {
    return value === 'inherit' ? '' : ` otusMotion="${value}"`;
}

export function applicationSource(level: OtusMotionSetting): string {
    return `import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {OtusMotionDirective, provideOtusMotion} from '@otus-ui/core';
import {TuiButton} from '@taiga-ui/core';

@Component({
    selector: 'app-root',
    imports: [TuiButton, OtusMotionDirective],
    templateUrl: './app.component.html',
})
export class AppComponent {}

bootstrapApplication(AppComponent, {
    providers: [provideOtusMotion({level: '${level}'})],
});`;
}

export function motionSource(
    example: Example,
    region: Setting,
    nested: Setting,
    button: Setting,
): string {
    const action = '<button tuiButton>Продолжить</button>';

    switch (example) {
        case 'global':
            return action;
        case 'unsupported':
            return `<section${attribute(region)}>
  <label><input otusMotion tuiCheckbox type="checkbox" [formControl]="remember" /> Запомнить выбор</label>
  ${action}
</section>`;
        case 'region':
            return `<section${attribute(region)}>\n  ${action}\n</section>`;
        case 'button':
            return `<section${attribute(region)}>
  ${action}
  <button tuiButton${attribute(button)}>Отмена</button>
</section>`;
        case 'nested':
            return `<section${attribute(region)}>
  <button tuiButton>Сохранить</button>
  <section${attribute(nested)}>
    ${action}
    <button tuiButton${attribute(button)}>Отмена</button>
  </section>
</section>`;
    }
}

@Component({
    selector: 'otus-motion-example',
    imports: [OtusMotionDirective, TuiButton, TuiCheckbox, ReactiveFormsModule],
    templateUrl: './motion.component.html',
    styleUrl: './motion.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MotionExample {
    readonly example = input<Example>('nested');
    readonly region = input<Setting>('expressive');
    readonly nested = input<Setting>('medium');
    readonly button = input<Setting>('none');
    readonly showCode = input(false);
    readonly application = input<OtusMotionSetting>('medium');

    protected readonly remember = new FormControl(false, {nonNullable: true});
    protected readonly area = computed(() => override(this.region()));
    protected readonly inner = computed(() => override(this.nested()));
    protected readonly exception = computed(() => override(this.button()));
    protected readonly code = computed(() => {
        const template = motionSource(
            this.example(),
            this.region(),
            this.nested(),
            this.button(),
        );

        return this.example() === 'global'
            ? `${applicationSource(this.application())}\n\n// app.component.html\n${template}`
            : template;
    });
}
