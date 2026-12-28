export const samples = {
    list: '<ul BIND>@for (item of items(); track item) { <li tuiCell="s"><span tuiTitle>{{ item }}</span></li> }</ul>',
    grid: '<div BIND>@for (cell of cells; track cell) { <i style="height: 1rem; border-radius: var(--tui-radius-xs); background: var(--otus-background-accent-2)"></i> }</div>',
    scroll: '<div BIND tabindex="0" aria-label="Модули курса" role="region">@for (item of lessons; track item) { <div tuiCell="s"><span tuiTitle>{{ item }}</span></div> }</div>',
    height: '<div BIND><section tuiCardLarge="compact" appearance="floating"><strong tuiTitle>Материалы курса</strong>@if (changed()) { <p>Лекции, задания и решения</p> }</section></div>',
    page: '<div BIND><article tuiCardLarge="compact" appearance="floating"><strong tuiTitle>{{ changed() ? "Практика" : "Теория" }}</strong><p>{{ changed() ? "Решите задачу" : "Прочитайте главу" }}</p></article></div>',
    text: '<div BIND style="font:var(--otus-typography-heading-h3); font-family:var(--otus-typography-family-display)">{{ label() }}</div>',
    phrases: '<div BIND><span>{{ label() }}</span></div>',
    numbers:
        '<div BIND style="font:var(--otus-typography-heading-h1); font-family:var(--otus-typography-family-display); font-variant-numeric:tabular-nums">{{ changed() ? 248 : 125 }}</div>',
    choices:
        '<div tuiCardLarge="compact" appearance="floating" tuiCell="s" BIND><button tuiButton otusMotion="none" size="s" appearance="flat" type="button">Теория</button><button tuiButton otusMotion="none" size="s" appearance="flat" type="button">Практика</button></div>',
    image: '<div BIND><img src="assets/univer-site/team.webp" alt="Команда университета" /></div>',
    icons: '<span BIND style="display:inline-flex"><button tuiIconButton type="button" otusMotion="none" [iconStart]="iconName()" [attr.aria-label]="actionLabel()" [attr.aria-pressed]="effect() === \'toggle-transition\' ? changed() : null" (click)="activate()"></button></span>',
    button: '<span BIND style="display:inline-flex"><button tuiButton otusMotion="none" type="button">Продолжить</button></span>',
    surface:
        '<div BIND><article tuiCardLarge="compact" appearance="floating"><div tuiCell="m"><tui-icon icon="@otus.outline.book-open-01-lined" /><strong tuiTitle>Материалы курса</strong></div></article></div>',
} as const;
