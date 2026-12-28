import {
    ChangeDetectionStrategy,
    Component,
    computed,
    ElementRef,
    input,
    signal,
    viewChild,
} from '@angular/core';
import {TuiButton, TuiCell, TuiIcon, TuiTitle} from '@taiga-ui/core';
import {TuiCardLarge} from '@taiga-ui/layout';
import {
    OtusMotionDirective,
    type OtusMotionEffect,
    type OtusMotionOptions,
    type OtusMotionSetting,
} from '@otus-ui/core';

import {samples} from './effect-examples';

export function effectCode(
    effect: OtusMotionEffect,
    sample: keyof typeof samples,
    options: OtusMotionOptions,
    level: OtusMotionSetting | '',
): string {
    const args = [
        'otusMotion' + (level ? '="' + level + '"' : ''),
        'otusMotionEffect="' + effect + '"',
    ];
    if (Object.keys(options).length)
        args.push("[otusMotionOptions]='" + JSON.stringify(options) + "'");
    args.push('[otusMotionReplay]="revision()"');
    if (sample === 'scroll') args.push('style="height: 8rem; overflow: auto"');
    if (sample === 'image' || sample === 'phrases') args.push('style="overflow: hidden"');
    if (sample === 'grid')
        args.push(
            'style="display: grid; grid-template-columns: repeat(6, 1rem); gap: .5rem"',
        );
    return samples[sample].replace('BIND', args.join('\n    '));
}

@Component({
    selector: 'otus-effect-example',
    imports: [OtusMotionDirective, TuiButton, TuiCell, TuiIcon, TuiTitle, TuiCardLarge],
    templateUrl: './effect-example.component.html',
    styleUrl: './effect-example.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EffectExample {
    readonly effect = input.required<OtusMotionEffect>();
    readonly heading = input.required<string>();
    readonly purpose = input.required<string>();
    readonly sample = input.required<keyof typeof samples>();
    readonly options = input.required<OtusMotionOptions>();
    readonly level = input<OtusMotionSetting | ''>('');
    readonly experimental = input(false);
    private readonly scrollHost = viewChild<ElementRef<HTMLElement>>('scrollHost');
    readonly revision = signal(0);
    readonly changed = computed(() => Boolean(this.revision() % 2));
    readonly iconName = computed(() => {
        let icon: string;
        switch (this.effect()) {
            case 'copy-feedback':
                icon = this.revision() ? 'check' : 'copy-01';
                break;
            case 'toggle-transition':
                icon = this.changed() ? 'bookmark-check' : 'bookmark';
                break;
            case 'icon-animation':
                icon = 'bell-01';
                break;
            default:
                icon = this.changed() ? 'check' : 'arrow-right';
        }
        return '@otus.outline.' + icon + '-lined';
    });
    readonly label = computed(() => {
        if (this.effect() === 'typing')
            return this.changed() ? 'Дизайн ✦' : 'Разработка 👩🏽‍💻';
        return this.changed() ? 'Дизайн' : 'Разработка';
    });
    readonly items = computed(() =>
        this.changed() && this.effect() !== 'stagger'
            ? ['Практика', 'Теория', 'Разбор']
            : ['Теория', 'Разбор', 'Практика'],
    );
    readonly cells = Array.from({length: 24}, (_, i) => i);
    readonly lessons = Array.from({length: 14}, (_, i) => 'Модуль ' + (i + 1));
    readonly feedback = signal('');
    readonly code = computed(() =>
        effectCode(this.effect(), this.sample(), this.options(), this.level()),
    );
    readonly actionLabel = computed(() => {
        switch (this.effect()) {
            case 'copy-feedback':
                return 'Скопировать название курса';
            case 'pinned-list':
                return this.changed() ? 'Открепить практику' : 'Закрепить практику';
            case 'toggle-transition':
                return 'Переключить отметку';
            case 'scroll-fade':
            case 'scroll-progress':
                return 'Прокрутить список';
            default:
                return 'Повторить переход';
        }
    });

    async activate(): Promise<void> {
        if (this.effect() === 'copy-feedback') {
            try {
                await navigator.clipboard.writeText('Материалы курса');
                this.feedback.set('Название скопировано');
            } catch {
                this.feedback.set('Браузер запретил копирование');
                return;
            }
        }
        const scroll = this.scrollHost()?.nativeElement;
        if (scroll)
            scroll.scrollTop =
                scroll.scrollTop >= scroll.scrollHeight - scroll.clientHeight - 1
                    ? 0
                    : scroll.scrollTop + scroll.clientHeight / 2;
        this.revision.update((value) => value + 1);
    }

    async copyCode(): Promise<void> {
        try {
            await navigator.clipboard.writeText(this.code());
            this.feedback.set('Пример скопирован');
        } catch {
            this.feedback.set('Выделите код и скопируйте его вручную');
        }
    }
}
