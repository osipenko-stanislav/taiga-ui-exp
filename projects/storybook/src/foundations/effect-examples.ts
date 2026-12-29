export const samples = {
    list: '<ul BIND>@for (item of items(); track item) { <li tuiCell="s"><span tuiTitle>{{ item }}</span></li> }</ul>',
    grid: '<div tuiChip appearance="secondary"><div BIND>@for (cell of cells; track cell) { <i style="height: .5rem; border-radius: 50%; opacity:.18; background: var(--otus-background-accent-2)"></i> }</div><span>Синхронизация</span></div>',
    scroll: '<div BIND tabindex="0" aria-label="Модули курса" role="region">@for (item of lessons; track item) { <div tuiCell="s"><span tuiTitle>{{ item }}</span></div> }</div>',
    height: '<div BIND tuiAppearance="floating" style="border-radius:var(--tui-radius-l)"><section tuiCardLarge="compact"><strong tuiTitle>Материалы курса</strong>@if (changed()) { <p>Лекции, задания и решения</p> }</section></div>',
    page: '<div BIND tuiAppearance="floating" style="display:grid;overflow:clip;border-radius:var(--tui-radius-l)"><article style="grid-area:1/1;z-index:1;background:var(--tui-background-base)" tuiCardLarge="compact"><strong tuiTitle>{{ changed() ? "Практика" : "Теория" }}</strong><p>{{ changed() ? "Решите задачу" : "Прочитайте главу" }}</p></article><article aria-hidden="true" inert tuiCardLarge="compact" style="grid-area:1/1;opacity:0"><strong tuiTitle>{{ changed() ? "Теория" : "Практика" }}</strong><p>{{ changed() ? "Прочитайте главу" : "Решите задачу" }}</p></article></div>',
    text: '<div BIND style="font:var(--otus-typography-heading-h3); font-family:var(--otus-typography-family-display)">{{ label() }}</div>',
    phrases: '<div BIND><span>{{ label() }}</span></div>',
    numbers:
        '<div BIND style="font:var(--otus-typography-heading-h1); font-family:var(--otus-typography-family-display); font-variant-numeric:tabular-nums">{{ changed() ? 248 : 125 }}</div>',
    choices:
        '<div tuiCardLarge="compact" appearance="floating" tuiCell="s" BIND><button tuiButton otusMotion="none" size="s" appearance="flat" type="button">Теория</button><button tuiButton otusMotion="none" size="s" appearance="flat" type="button">Практика</button></div>',
    image: '<div BIND tabindex="0" role="group" aria-label="Увеличение фотографии команды"><img src="assets/univer-site/team.webp" alt="Команда университета" /></div>',
    icons: '<button tuiIconButton type="button" [attr.aria-label]="actionLabel()" [attr.aria-pressed]="effect() === \'toggle-transition\' ? changed() : null" (click)="activate()"><span BIND style="display:inline-flex"><tui-icon [icon]="iconName()" />@if (effect() === \'copy-feedback\' && revision() > 0) { <tui-icon aria-hidden="true" icon="@otus.outline.copy-01-lined" style="position:absolute;inset:0;opacity:0" /> }</span></button>',
    faces: '<button style="padding:0;border:0;background:transparent;cursor:pointer" type="button" aria-label="Продолжить" (click)="activate()"><span BIND style="display:grid; perspective:1000px"><span tuiChip appearance="primary" style="grid-area:1/1;justify-content:center">Продолжить</span><span tuiChip appearance="secondary" aria-hidden="true" style="grid-area:1/1;justify-content:center;opacity:0">Дальше →</span></span></button>',
    burst: '<span BIND style="display:inline-flex"><button tuiIconButton appearance="secondary" size="s" otusMotion="none" aria-label="Поблагодарить" type="button" iconStart="@otus.outline.heart-lined"></button></span>',
    button: '<span BIND style="display:inline-flex"><button tuiButton otusMotion="none" type="button">Продолжить</button></span>',
    surface:
        '<div BIND><article tuiCardLarge="compact" appearance="floating"><div tuiCell="m"><tui-icon icon="@otus.outline.book-open-01-lined" /><strong tuiTitle>Материалы курса</strong></div></article></div>',
} as const;
