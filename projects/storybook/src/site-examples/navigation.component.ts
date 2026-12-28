import {OtusMotionDirective} from '@otus-ui/core';
import {NgTemplateOutlet} from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    computed,
    inject,
    input,
    signal,
    viewChild,
    type TemplateRef,
} from '@angular/core';
import {
    TUI_BREAKPOINT,
    TuiButton,
    TuiDataList,
    TuiDialog,
    TuiDialogService,
    TuiDropdown,
    TuiLink,
} from '@taiga-ui/core';
import {TuiItemsWithMore} from '@taiga-ui/kit';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({
    selector: 'otus-site-navigation-example',
    imports: [
        NgTemplateOutlet,
        OtusMotionDirective,
        TuiButton,
        TuiDataList,
        TuiDialog,
        TuiDropdown,
        TuiItemsWithMore,
        TuiLink,
    ],
    templateUrl: './navigation.component.html',
    styleUrl: './navigation.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiSiteNavigationExample {
    private readonly breakpoint = inject(TUI_BREAKPOINT);
    private readonly dialog = inject(TuiDialogService);
    private readonly request = viewChild.required<TemplateRef<unknown>>('request');
    private readonly untilDestroyed = takeUntilDestroyed();

    public readonly showHeader = input(true);
    protected readonly menuOpen = signal(false);
    protected readonly dialogOpen = signal(false);
    protected readonly notificationsOpen = signal(false);
    protected readonly dark = signal(false);
    protected readonly mobile = computed(() => this.breakpoint() === 'mobile');
    protected readonly dialogOptions = computed(() => ({
        label: 'Узнать о поступлении',
        appearance: this.mobile() ? 'fullscreen' : 'taiga',
    }));
    protected readonly links = [
        {title: 'Главная', href: 'https://cu.ru/'},
        {title: 'Грантовый конкурс', href: 'https://cu.ru/grants'},
        {title: 'Поступление', href: 'https://cu.ru/bachelor'},
        {title: 'Мероприятия', href: 'https://cu.ru/events'},
    ];

    protected openAsService(): void {
        this.dialog
            .open(this.request(), this.dialogOptions())
            .pipe(this.untilDestroyed)
            .subscribe();
    }
}
