import {OtusMotionDirective} from '@otus-ui/core';
import {DOCUMENT} from '@angular/common';
import {ChangeDetectionStrategy, Component, inject, input, signal} from '@angular/core';
import {TuiButton} from '@taiga-ui/core';

@Component({
    selector: 'otus-page-shell',
    imports: [OtusMotionDirective, TuiButton],
    templateUrl: './page-shell.component.html',
    styleUrl: './page-shell.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiPageShell {
    private readonly document = inject(DOCUMENT);

    protected readonly copyStatus = signal('Копировать ссылку');
    public readonly title = input.required<string>();
    public readonly version = input('OTUS · эксперимент');
    public readonly description = input.required<string>();
    public readonly figmaUrl = input<string | null>(null);
    public readonly related = input<ReadonlyArray<{title: string; href: string}>>([]);

    protected async copyLink(): Promise<void> {
        const url = new URL(this.document.location.href);
        const id = url.searchParams.get('id');

        if (id) {
            url.pathname = url.pathname.replace(/iframe[.]html$/, '');
            url.searchParams.delete('id');
            url.searchParams.delete('viewMode');
            url.searchParams.set('path', '/story/' + id);
        }

        try {
            await navigator.clipboard.writeText(url.href);
            this.copyStatus.set('Ссылка скопирована');
        } catch {
            this.copyStatus.set('Не удалось скопировать');
        }

        window.setTimeout(() => this.copyStatus.set('Копировать ссылку'), 3000);
    }
}
