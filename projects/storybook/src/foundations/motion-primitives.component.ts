import {motionReference} from './motion-references';
import {ChangeDetectionStrategy, Component, computed, input, signal} from '@angular/core';
import {TuiButton, TuiLink} from '@taiga-ui/core';
import {TuiChip} from '@taiga-ui/kit';
import {
    OtusMotionDirective,
    type OtusMotionEffect,
    type OtusMotionSetting,
} from '@otus-ui/core';

export function primitiveCode(
    effect: OtusMotionEffect,
    level: OtusMotionSetting | '',
    amount: number | undefined,
    rollDistance?: number,
    duration?: number,
    limit?: number,
    easing = 'ease-out',
): string {
    const parameter =
        effect === 'press'
            ? `--otus-motion-press-inset: ${amount}px`
            : `--otus-motion-stagger-step: ${amount}ms`;

    const styles = amount === undefined ? [] : [parameter];
    if (effect !== 'press' && rollDistance !== undefined)
        styles.push('--otus-motion-roll-distance: ' + rollDistance + '%');
    if (effect !== 'press' && limit !== undefined)
        styles.push('--otus-motion-stagger-limit: ' + limit + 'ms');
    if (duration !== undefined)
        styles.push(
            (effect === 'press' ? '--otus-button-bg' : '--otus-text-roll') +
                ': ' +
                duration +
                'ms ' +
                easing,
        );
    return `<button tuiChip appearance="primary" type="button" otusMotion${level ? '="' + level + '"' : ''} otusMotionEffect="${effect}"${styles.length ? '\n    style="' + styles.join('; ') + '"' : ''}>Продолжить</button>`;
}

@Component({
    selector: 'otus-primitive-example',
    imports: [OtusMotionDirective, TuiButton, TuiChip, TuiLink],
    templateUrl: './motion-primitives.component.html',
    styleUrl: './motion-primitives.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrimitiveExample {
    readonly referenceUrl = computed(() => motionReference(this.effect()).url);
    readonly effect = input<OtusMotionEffect>('press');
    readonly level = input<OtusMotionSetting | ''>('medium');
    readonly amount = input<number>();
    readonly experimental = input(true);
    readonly rollDistance = input<number>();
    readonly limit = input<number>();
    readonly duration = input<number>();
    readonly easing = input('ease-out');
    readonly feedback = signal('');
    protected readonly timing = computed(() =>
        this.duration() === undefined ? null : this.duration() + 'ms ' + this.easing(),
    );
    async copy(): Promise<void> {
        try {
            await navigator.clipboard.writeText(this.code());
            this.feedback.set('Пример скопирован');
        } catch {
            this.feedback.set('Выделите и скопируйте код');
        }
    }
    readonly showCode = input(false);
    protected readonly code = computed(() =>
        primitiveCode(
            this.effect(),
            this.level(),
            this.amount(),
            this.rollDistance(),
            this.duration(),
            this.limit(),
            this.easing(),
        ),
    );
}
