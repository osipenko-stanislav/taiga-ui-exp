export interface ApiProperty {
    readonly name: string;
    readonly type: string;
    readonly defaultValue: string;
    readonly description: string;
}

export interface ExampleGroup {
    readonly title: string;
    readonly names: readonly string[];
    readonly description?: string;
    readonly stories?: Readonly<Record<string, {description?: string}>>;
}

export const OTUS_PAGE_METADATA: Readonly<
    Record<
        string,
        {
            title: string;
            description: string;
            related: ReadonlyArray<{title: string; href: string}>;
            figmaUrl?: string | null;
            groups?: readonly ExampleGroup[];
            api?: readonly ApiProperty[];
            accessibilityUrl?: string;
            references?: ReadonlyArray<{title: string; href: string}>;
            status?: 'stable' | 'experimental';
            sourceUrl?: string;
            usageUrl?: string;
            sections?: ReadonlyArray<{
                title: string;
                body: string;
                table?: {
                    columns: ReadonlyArray<string>;
                    rows: ReadonlyArray<ReadonlyArray<string>>;
                };
            }>;
        }
    >
> = {
    'directives-overview': {
        title: 'Директивы OTUS',
        description:
            'Директивы дополняют компоненты Taiga UI в тех шаблонах, где нужны возможности OTUS. Компоненты сохраняют свои свойства, события и управление с клавиатуры.',
        sections: [
            {
                title: 'Как подключить директиву',
                body: 'Добавьте директиву из @otus-ui/core в imports компонента. Angular применит её в шаблоне этого компонента. Если кнопка находится в шаблоне дочернего компонента, импортируйте директиву и там.',
            },
            {
                title: 'Где задать настройку',
                body: 'Выберите общее поведение для приложения, а исключения задайте в шаблоне. Например, для формы можно выбрать Expressive, а на кнопке «Отмена» отключить эффекты.',
            },
        ],
        related: [
            {title: 'Подключение Motion', href: './?path=/docs/directives-motion--docs'},
            {title: 'Уровни движения', href: './?path=/docs/foundations-motion--docs'},
        ],
    },
    'directives-motion': {
        title: 'Motion',
        sourceUrl:
            'https://github.com/osipenko-stanislav/taiga-ui-exp/tree/otus-extension/projects/otus-ui/src',
        references: [
            {
                title: 'Селекторы Angular',
                href: 'https://angular.dev/guide/components/selectors',
            },
            {title: 'Button в Taiga UI', href: 'https://taiga-ui.dev/components/button/'},
        ],
        description:
            'Директива otusMotion задаёт уровень движения для области интерфейса или отдельной кнопки. Наведите указатель на кнопки или перейдите к ним клавишей Tab. В Playground меняйте значения в Controls.',
        sections: [
            {
                title: 'Подключение',
                body: 'При запуске приложения задайте уровень через provideOtusMotion({level: "medium"}). Добавьте OtusMotionDirective из @otus-ui/core и TuiButton из @taiga-ui/core в imports компонента. В его шаблоне кнопки tuiButton и tuiIconButton подключат Motion автоматически. У кнопки с одной иконкой движется только фон, доступное имя сохраняется. В шаблонах без импорта директивы действует штатное поведение Taiga.',
            },
            {
                title: 'Приоритет настроек',
                body: 'Применяется первая подходящая настройка в таблице. Пустой атрибут otusMotion и значение null сохраняют наследование. Чтобы отключить дополнительные эффекты, укажите none.',
                table: {
                    columns: ['Приоритет', 'Где задано', 'Как действует'],
                    rows: [
                        [
                            '1',
                            'prefers-reduced-motion: reduce',
                            'Отключает эффекты OTUS при любых настройках приложения.',
                        ],
                        [
                            '2',
                            'Кнопка',
                            'Собственное значение действует только на эту кнопку.',
                        ],
                        [
                            '3',
                            'Ближайшая область',
                            'Вложенная секция может переопределить настройку внешней.',
                        ],
                        [
                            '4',
                            'Существующая тема data-otus-motion',
                            'Если Angular-контекст пуст, используется ближайшая настройка темы.',
                        ],
                        ['5', 'Приложение', 'Если уровень не задан, действует Minimal.'],
                    ],
                },
            },
            {
                title: 'Как отключить эффекты',
                body: 'Укажите otusMotion="none" на кнопке или секции. Вложенная кнопка со своим уровнем может включить движение снова. Системное ограничение движения действует всегда. Состояния фокуса и доступности по-прежнему задаёт компонент.',
            },
            {
                title: 'Поддержка компонентов',
                body: 'Доступны адаптеры Button и Tabs. Для вкладок добавьте otusMotion на tui-tabs. На секции или компоненте без адаптера директива передаёт настройку потомкам. Сам элемент сохраняет обычное поведение. Для кнопок в шаблоне дочернего компонента импортируйте OtusMotionDirective в этом компоненте. В диалогах наследование зависит от места объявления шаблона и инжектора Angular. Для отдельно созданного содержимого задайте контекст явно.',
            },
        ],
        groups: [
            {
                title: 'Примеры подключения',
                names: [
                    'Настройка приложения',
                    'Область интерфейса',
                    'Вложенные области',
                    'Исключение для кнопки',
                    'Компонент без адаптера',
                ],
            },
        ],
        api: [
            {
                name: 'otusMotionEffect',
                type: 'OtusMotionEffect',
                defaultValue: '—',
                description:
                    'Выбирает независимый эффект на HTML-элементе. Список и работающие примеры находятся в каталоге Motion. На tuiButton и tui-tabs приоритет у адаптера.',
            },
            {
                name: 'otusMotionOptions',
                type: 'OtusMotionOptions',
                defaultValue: 'Профиль',
                description:
                    'Настройки независимого перехода. В каталоге Controls показывает параметры конкретного эффекта. Для press, text и text-reveal используйте CSS-переменные.',
            },
            {
                name: 'otusMotionReplay',
                type: 'number',
                defaultValue: '—',
                description:
                    'Измените число для повторного запуска перехода. Поверхности press, text и text-reveal реагируют на взаимодействие.',
            },
            {
                name: 'provideOtusMotion({level})',
                type: 'OtusMotionSetting',
                defaultValue: 'minimal',
                description:
                    'Задаёт начальный уровень для приложения. Также принимает строку. Имеет приоритет над полем motion в provideOtusUi.',
            },
            {
                name: 'OtusMotionService.setLevel()',
                type: 'OtusMotionSetting',
                defaultValue: '—',
                description:
                    'Меняет общую настройку во время работы приложения. Локальные значения сохраняются.',
            },
            {
                name: 'otusMotion',
                type: "OtusMotionSetting | '' | null",
                defaultValue: 'Наследование',
                description:
                    'Значения OtusMotionLevel — minimal, medium и expressive. OtusMotionSetting также допускает none. Используйте [otusMotion] для привязки к переменной.',
            },
        ],
        related: [
            {
                title: 'Эффекты без Taiga',
                href: './?path=/docs/foundations-motion-primitives--docs',
            },
            {title: 'Движение вкладок', href: './?path=/story/navigation-tabs--motion'},
            {title: 'Обзор директив', href: './?path=/docs/directives-overview--docs'},
            {title: 'Уровни движения', href: './?path=/docs/foundations-motion--docs'},
            {title: 'Button', href: './?path=/docs/components-button--docs'},
        ],
    },
    'foundations-motion-primitives': {
        title: 'Motion Primitives',
        description:
            'Попробуйте сжатие фона и прокрутку короткой подписи на кнопке с оформлением Chip из темы OTUS. Наведите указатель или перейдите к кнопке клавишей Tab. В Controls меняйте уровень и параметры движения.',
        sourceUrl:
            'https://github.com/osipenko-stanislav/taiga-ui-exp/blob/otus-extension/projects/otus-ui/src/motion-primitives.ts',
        sections: [
            {
                title: 'Быстрый старт',
                body: 'Подключите стили OTUS и добавьте OtusMotionDirective из @otus-ui/core в imports. Укажите otusMotion и выберите otusMotionEffect. Для примера импортируйте TuiChip из @taiga-ui/kit. Директива tuiChip задаёт оформление, otusMotionEffect выбирает эффект. В Button эти же механики сочетает адаптер.',
            },
            {
                title: 'Как выбрать эффект',
                body: 'Для интерактивной поверхности выберите press. Для короткой однострочной подписи подойдёт text. Символы сохраняют положение при письме слева направо и справа налево. Длинный текст с переносами оставьте статичным. В примере шаг увеличен до 12 мс, чтобы последовательность было легче заметить.',
            },
            {
                title: 'Параметры поверхности',
                body: 'Button, IconButton и независимый press используют один фон. Button и text используют одну раскладку графем. В text-reveal появляется входящая копия той же подписи. Ролл и появление по графемам включаются в Expressive.',
                table: {
                    columns: ['CSS-переменная', 'По умолчанию', 'Что меняет'],
                    rows: [
                        [
                            '--otus-button-bg',
                            'Длительность и кривая текущего профиля',
                            'Время и кривая перехода фона',
                        ],
                        [
                            '--otus-motion-press-inset',
                            '2px',
                            'Отступ краёв фона в Medium и Expressive',
                        ],
                        [
                            '--otus-text-roll',
                            'Длительность и кривая Expressive',
                            'Время и кривая перехода графем',
                        ],
                        [
                            '--otus-motion-roll-distance',
                            '110%',
                            'Расстояние между исходной и входящей строками',
                        ],
                        [
                            '--otus-motion-stagger-step',
                            'calc(1s / 150)',
                            'Шаг задержки между соседними графемами',
                        ],
                        [
                            '--otus-motion-stagger-limit',
                            '200ms',
                            'Верхний предел задержки последней графемы',
                        ],
                    ],
                },
            },
            {
                title: 'Темп переходов',
                body: 'При стандартных токенах Slide, смена текста и переходы между карточками занимают 120 мс в Minimal, 480 мс в Medium и 800 мс в Expressive. Паузы между буквами добавляются к этому времени. У Spring и Magnetic движение во время жеста определяется жёсткостью, массой и затуханием. В Minimal пружина возвращается без перелёта, в Expressive допускается перелёт. В Controls выберите «Параметры референса» для сравнения с оригиналом или «Свои параметры» для настройки.',
            },
            {
                title: 'Доступность',
                body: 'При none и prefers-reduced-motion: reduce оба эффекта отключены. Кнопка сохраняет исходную подпись, фокус и обработку нажатия. Директива не добавляет элементу роль или управление с клавиатуры.',
            },
        ],
        related: [
            ...[
                'Core',
                'Interaction',
                'Text',
                'Numbers',
                'Reveal',
                'Layout',
                'Icons',
            ].map((group) => ({
                title: group,
                href: './?path=/docs/motion-catalog-' + group.toLowerCase() + '--docs',
            })),
            {title: 'Токены движения', href: './?path=/story/foundations-motion--tokens'},
            {title: 'Подключение Motion', href: './?path=/docs/directives-motion--docs'},
            {title: 'Button', href: './?path=/docs/components-button--docs'},
        ],
    },
    'foundations-motion': {
        title: 'Движение',
        description:
            'Движение помогает заметить отклик на действие и проследить за изменением состояния. Выбирайте выразительность с учётом того, как часто пользователь повторяет действие.',
        sections: [
            {
                title: 'Три уровня выразительности',
                body: 'Minimal даёт сдержанный отклик без изменения формы. Medium подчёркивает действие коротким движением. Expressive добавляет пружинный отклик и последовательное движение деталей. Если пользователь ограничил движение в системе, эффекты OTUS отключаются. В Motion Levels меняйте настройку в меню Motion на панели инструментов.',
            },
            {
                title: 'Как выбрать уровень для продукта',
                body: 'Начните с частоты действия. Это рекомендации, уровень можно изменить для отдельной области.',
                table: {
                    columns: ['Интерфейс', 'Пример настройки', 'Почему'],
                    rows: [
                        [
                            'Сайт',
                            'Expressive для перехода к заявке',
                            'Движение выделяет основное действие.',
                        ],
                        [
                            'LMS',
                            'Medium для перехода к уроку',
                            'Короткий отклик помогает заметить действие при чтении.',
                        ],
                        [
                            'Панель администратора',
                            'Minimal для таблицы',
                            'При частых правках строки и подписи остаются на месте.',
                        ],
                    ],
                },
            },
            {
                title: 'Как устроен Motion',
                body: 'Motion Tokens задают время, кривую, расстояние и задержку. Motion Primitives используют эти значения для отдельных эффектов. Общий runtime выбирает настройку и останавливает эффекты при её смене. Motion Adapters связывают эффекты с состояниями компонента. Адаптер Button управляет фоном и подписью, Tabs — индикатором выбора.',
            },
            {
                title: 'Motion Tokens',
                body: 'Меняйте CSS-переменные на элементе с эффектом. Длительности уровней используют переменные Taiga. Для пружинного отклика Expressive применяет кривую --tui-curve-expressive-entrance.',
                table: {
                    columns: ['Переменная', 'Назначение', 'По умолчанию'],
                    rows: [
                        ['--otus-motion-press-inset', 'Отступ фона от края', '2px'],
                        ['--otus-motion-roll-distance', 'Смещение буквы', '110%'],
                        ['--otus-motion-stagger-step', 'Пауза между буквами', '1/150 с'],
                        ['--otus-motion-stagger-limit', 'Предел задержки', '200ms'],
                    ],
                },
            },
        ],
        sourceUrl:
            'https://github.com/osipenko-stanislav/taiga-ui-exp/blob/otus-extension/projects/otus-ui/styles/otus-ui.less',
        related: [
            {
                title: 'Motion Primitives',
                href: './?path=/docs/foundations-motion-primitives--docs',
            },
            {
                title: 'Как подключить Motion',
                href: './?path=/docs/directives-motion--docs',
            },
        ],
    },
    'foundations-colors': {
        title: 'Цвета Taiga UI',
        description:
            'Семантические цвета и градиенты, которые используют компоненты Taiga UI в светлой и тёмной теме.',
        figmaUrl:
            'https://www.figma.com/design/3b3aUHHcX9J8gHNHtVZ8ZH/TUI-Colors?m=auto&t=6MRjfuPOHcxr6n1L-6',
        related: [],
    },
    'foundations-shadows': {
        title: 'Тени и уровни',
        description:
            'Уровни поверхности и elevation-токены для визуальной иерархии интерфейса.',
        figmaUrl:
            'https://www.figma.com/design/apL7o9krjDjbrRTVh21kdi/TUI-Elevations?m=auto&t=6MRjfuPOHcxr6n1L-6',
        related: [],
    },
    'foundations-typography': {
        title: 'Типографика OTUS',
        description:
            'Шрифты, начертания, размеры и межстрочные интервалы, используемые в OTUS.',
        figmaUrl:
            'https://www.figma.com/design/eAaulUGxLxRIaGDftB6T4g/OTUS-Typography?m=auto&t=6MRjfuPOHcxr6n1L-6',
        related: [],
    },
    'foundations-dimensions': {
        title: 'Размеры Taiga UI',
        description:
            'Размеры контролов, отступы и радиусы, которые формируют геометрию компонентов Taiga UI.',
        figmaUrl:
            'https://www.figma.com/design/W5Tlq1zbtKabmCEYJoPpQV/TUI-Dimentions?m=auto&t=6MRjfuPOHcxr6n1L-6',
        related: [],
    },
    'documentation-styles-layout-otus-global-dimensions': {
        title: 'Размеры OTUS',
        description: 'Глобальные размерные примитивы OTUS и их применение в теме.',
        figmaUrl:
            'https://www.figma.com/design/9kCRAjrqLxQdEvnQOL388r/OTUS-Dimesions?m=auto&t=6MRjfuPOHcxr6n1L-6',
        related: [],
    },
    'documentation-styles-otus-global-colors': {
        title: 'Глобальные цвета OTUS',
        description:
            'Брендовые примитивы руководства по стилю 3.0.1: нейтральная палитра, базовые синий и оранжевый, палитры школ и дополнительные акценты. Фирменные цвета — Neutral 950, Neutral 100, Blue 500 и Orange 400.',
        figmaUrl:
            'https://www.figma.com/design/wfYbz5Oy4OdBMoWoTkOksN/OTUS-Global-colors?m=auto&t=6MRjfuPOHcxr6n1L-6',
        related: [],
    },
    'documentation-styles-control-typography': {
        title: 'Типографика элементов управления',
        description:
            'Живые образцы типографики для кнопок, полей, меток, вкладок и других элементов управления.',
        figmaUrl:
            'https://www.figma.com/design/eAaulUGxLxRIaGDftB6T4g/OTUS-Typography?m=auto&t=6MRjfuPOHcxr6n1L-6',
        related: [],
    },
    'foundations-icons': {
        title: 'Иконки OTUS',
        description: 'Наборы иконок OTUS и правила их использования в интерфейсе.',
        figmaUrl:
            'https://www.figma.com/design/3tBmMFnHsuXm2EQ8yOOHj5/OTUS--icons?m=auto&t=6MRjfuPOHcxr6n1L-6',
        related: [],
    },
    'components-buttons-button': {
        title: 'Button',
        description:
            'Кнопка запускает действие: отправляет форму, подтверждает выбор или открывает следующий шаг. Поддерживает размеры, оформление, иконки и состояние загрузки.',
        figmaUrl:
            'https://www.figma.com/design/EAeQbn3wkeqLwO5kxsFh7I/OTUS-Buttons?m=auto&t=6MRjfuPOHcxr6n1L-6',
        groups: [
            {title: 'Размеры', names: ['Sizes']},
            {title: 'Оформление', names: ['Appearance']},
            {
                title: 'Иконки и композиции',
                names: ['Icons', 'Two labels', 'Link', 'Label'],
            },
            {title: 'Состояния', names: ['Loading', 'Options with DI', 'Vertical']},
        ],
        related: [
            {title: 'Link', href: './?path=/docs/components-link--docs'},
            {
                title: 'ButtonGroup',
                href: './?path=/docs/components-buttons-buttongroup--docs',
            },
        ],
    },
    'documentation-styles-colors-taiga-to-otus-mapping': {
        title: 'Маппинг цветов OTUS',
        description:
            'Связь брендовых примитивов, семантических ролей и переменных Taiga UI: нейтральный primary общий для школ, акцентные роли следуют палитре школы, функциональные статусы не зависят от школы.',
        figmaUrl:
            'https://www.figma.com/design/Xo8zp9MQDCiC6wTGK0eHMr/OTUS-Colors?m=auto&t=6MRjfuPOHcxr6n1L-6',
        related: [
            {
                title: 'Глобальные цвета OTUS',
                href: './?path=/docs/documentation-styles-otus-global-colors--docs',
            },
            {title: 'Цвета Taiga UI', href: './?path=/docs/foundations-colors--docs'},
        ],
    },
    'components-button': {
        title: 'Button',
        description:
            'Button — базовый компонент для обычных кнопок и кнопок с иконками. Его можно применять к элементам button, a и label. Кнопка запускает действие, отправляет форму, подтверждает выбор или открывает следующий шаг. Поддерживает размеры, варианты оформления, иконки, состояние загрузки и клавиатурный фокус.',
        status: 'stable',
        sourceUrl:
            'https://github.com/taiga-family/taiga-ui/tree/main/projects/core/components/button',
        usageUrl: 'https://taiga-ui.dev/components/button',
        accessibilityUrl: 'https://www.w3.org/WAI/ARIA/apg/patterns/button/',
        references: [
            {
                title: 'Роль button в ARIA на MDN',
                href: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/button_role',
            },
            {
                title: 'Примеры кнопок в Taiga UI',
                href: 'https://taiga-ui.dev/components/button/',
            },
            {
                title: 'Элемент button в HTML',
                href: 'https://developer.mozilla.org/ru/docs/Web/HTML/Reference/Elements/button',
            },
        ],
        api: [
            {
                name: 'label',
                type: 'string',
                defaultValue: "'Continue'",
                description: 'Задаёт текст внутри кнопки в примере Storybook.',
            },
            {
                name: 'appearance',
                type: 'string',
                defaultValue: "'primary'",
                description:
                    'Определяет оформление кнопки, например primary для основного действия или secondary для дополнительного.',
            },
            {
                name: 'size',
                type: "'xs' | 's' | 'm' | 'l' | 'xl'",
                defaultValue: "'l'",
                description:
                    'Задаёт размер кнопки. В панели Controls доступны размеры от xs до l.',
            },
            {
                name: 'disabled',
                type: 'boolean',
                defaultValue: 'false',
                description:
                    'Отключает кнопку. При переходе по клавише Tab браузер пропускает её.',
            },
            {
                name: 'loading',
                type: 'boolean',
                defaultValue: 'false',
                description:
                    'Показывает индикатор загрузки и блокирует повторные нажатия. Кнопка остаётся доступной для фокуса.',
            },
            {
                name: 'iconStart',
                type: 'string',
                defaultValue: "''",
                description: 'Задаёт иконку перед подписью кнопки.',
            },
            {
                name: 'iconEnd',
                type: 'string',
                defaultValue: "''",
                description: 'Задаёт иконку после подписи кнопки.',
            },
            {
                name: 'state',
                type: "'hover' | 'active' | 'disabled' | null",
                defaultValue: 'null',
                description:
                    'Задаёт визуальное состояние кнопки. При значении null кнопка реагирует на действия пользователя.',
            },
            {
                name: 'type',
                type: "'button' | 'submit' | 'reset'",
                defaultValue: "'button'",
                description:
                    'Определяет поведение кнопки в форме. В шаблоне примера задано значение button, поэтому кнопка не отправляет форму.',
            },
            {
                name: 'shape',
                type: '—',
                defaultValue: '—',
                description:
                    'У директивы TuiButton нет такого свойства. Скругление углов задают стили.',
            },
        ],
        figmaUrl:
            'https://www.figma.com/design/EAeQbn3wkeqLwO5kxsFh7I/OTUS-Buttons?m=auto&t=6MRjfuPOHcxr6n1L-6',
        sections: [
            {
                title: 'Движение кнопки',
                body: 'Наведите указатель на кнопку или перейдите к ней клавишей Tab. В Minimal меняется цвет. В Medium фон сжимается, а подпись остаётся на месте. В Expressive фон пружинит, а буквы прокручиваются по очереди. Во время загрузки и в недоступном состоянии кнопка не сжимается.',
            },
            {
                title: 'Когда использовать',
                body: 'Используйте кнопку для явного действия пользователя: отправки формы, подтверждения выбора, перехода или запуска процесса. На странице выделяйте одно основное действие через primary. Для второстепенных действий используйте secondary, outline или flat. Если действие ведёт на другой URL, применяйте тот же API к ссылке a.',
            },
            {
                title: 'Анатомия',
                body: 'Кнопка состоит из контейнера, подписи и опциональных иконок слева или справа. Сохраняйте понятную текстовую подпись даже для icon button — она нужна вспомогательным технологиям. В OTUS используется Medeo Medium: XS и S — 14/20 px, M и L — 16/24 px.',
            },
            {
                title: 'Варианты',
                body: 'Выбирайте размер по плотности интерфейса, а оформление — по важности действия. Иконки помогают быстро распознать действие, но не должны заменять подпись. Для длинного текста учитывайте ширину контейнера и не обрезайте label без явной причины.',
                table: {
                    columns: ['Размер', 'Высота', 'Применение'],
                    rows: [
                        ['XS', '24 px', 'Компактные элементы и плотные панели'],
                        ['S', '32 px', 'Таблицы, тулбары и вторичные действия'],
                        ['M', '44 px', 'Основной размер интерфейса'],
                        ['L', '56 px', 'Крупные действия и промо-блоки'],
                        ['--tui-radius-m', '8 px', 'Стандартное скругление кнопок'],
                        ['--tui-radius-xl', '24 px', 'Полностью скруглённые кнопки'],
                    ],
                },
            },
            {
                title: 'Состояния',
                body: 'Состояния disabled и loading сообщают о доступности действия и ходе операции. Hover, active и focus показывают реакцию интерфейса на указатель и клавиатуру. Loading сохраняет кнопку в DOM и не должен лишать пользователя контекста действия.',
            },
        ],
        groups: [
            {
                title: 'Варианты',
                names: ['Secondary', 'With Icons'],
                stories: {
                    Secondary: {
                        description:
                            'Оформите «Отмену» как второстепенную кнопку, чтобы рядом с ней выделялось основное действие «Сохранить».',
                    },
                    'With Icons': {
                        description:
                            'Иконки помогают распознать действие. Например, плюс перед подписью «Добавить» подсказывает, что кнопка создаёт новый элемент.',
                    },
                },
                description:
                    'Базовый и второстепенный сценарии, а также композиция с иконками.',
            },
            {
                title: 'Состояния',
                names: ['Disabled', 'Loading', 'Hover', 'Active', 'Focus'],
                stories: {
                    Disabled: {
                        description:
                            'Если действие пока недоступно, объясните рядом с кнопкой, что нужно сделать. Например, укажите, какие поля осталось заполнить.',
                    },
                    Loading: {
                        description:
                            'Индикатор показывает, что запрос ещё выполняется. Пока идёт загрузка, кнопка сохраняет фокус и блокирует повторные нажатия.',
                    },
                    Hover: {
                        description:
                            'При наведении указателя кнопка меняет цвет. Так видно, какая кнопка сработает при щелчке.',
                    },
                    Active: {
                        description:
                            'Пока пользователь удерживает кнопку мыши, кнопка на экране выглядит нажатой.',
                    },
                    Focus: {
                        description:
                            'Рамка показывает, на какой кнопке находится фокус при переходе по клавише Tab. Нажать эту кнопку можно клавишей Enter или пробелом.',
                    },
                },
                description:
                    'Кнопка поддерживает состояния недоступности, загрузки и интеракции: наведение, нажатие, фокус с клавиатуры.',
            },
        ],
        related: [
            {title: 'Настройка Motion', href: './?path=/docs/directives-motion--docs'},
            {title: 'Link', href: './?path=/docs/components-link--docs'},
            {
                title: 'ButtonGroup',
                href: './?path=/docs/components-buttons-buttongroup--docs',
            },
        ],
    },
    'components-checkbox': {
        title: 'Checkbox',
        description:
            'Чекбокс позволяет выбрать один или несколько вариантов из набора. Отдельный чекбокс подтверждает согласие или включение опции.',
        status: 'stable',
        sourceUrl:
            'https://github.com/taiga-family/taiga-ui/tree/main/projects/kit/components/checkbox',
        usageUrl: 'https://taiga-ui.dev/components/checkbox',
        sections: [
            {
                title: 'Когда использовать',
                body: 'Используйте чекбокс, когда пользователь выбирает ноль и более вариантов из группы. Для одного бинарного выбора предпочтителен переключатель (switch), а для единственного варианта из группы — радио-кнопка.',
            },
        ],
        related: [{title: 'Input', href: './?path=/docs/components-textfield--docs'}],
    },
    'components-textfield': {
        title: 'Input',
        description:
            'Поле ввода принимает текстовые значения: имя, поисковый запрос, данные формы. Поддерживает метку, плейсхолдер, иконки и состояния ошибки.',
        status: 'stable',
        sourceUrl:
            'https://github.com/taiga-family/taiga-ui/tree/main/projects/core/components/textfield',
        usageUrl: 'https://taiga-ui.dev/components/textfield',
        sections: [
            {
                title: 'Когда использовать',
                body: 'Используйте поле ввода, когда пользователь должен ввести или отредактировать короткий текст. Для многострочного текста используйте Textarea.',
            },
            {
                title: 'Анатомия',
                body: 'Поле состоит из метки, области ввода, плейсхолдера и опциональных иконок или кнопки очистки. Метка не исчезает при заполнении — она уезжает вверх.',
            },
        ],
        related: [
            {title: 'Checkbox', href: './?path=/docs/components-checkbox--docs'},
            {title: 'Button', href: './?path=/docs/components-button--docs'},
        ],
    },
    'navigation-otus-experiment': {
        title: 'Навигация OTUS',
        description:
            'Адаптивная навигационная оболочка с верхним меню, сервисным сайдбаром, быстрым поиском и мобильной панелью.',
        figmaUrl:
            'https://www.figma.com/design/yJH0kLE9Wh0OCD1LRaa9I0/?node-id=7965-7678',
        related: [
            {
                title: 'Табы OTUS',
                href: './?path=/story/navigation-tabs-otus-experimental--playground',
            },
            {title: 'Обзор системы', href: './?path=/story/обзор-системы--all'},
        ],
    },
    'navigation-tabs-otus-experimental': {
        title: 'Табы OTUS',
        description:
            'Расширение TuiTabs с фирменным активным состоянием, компактным размером и плавающей навигацией.',
        figmaUrl:
            'https://www.figma.com/design/yJH0kLE9Wh0OCD1LRaa9I0/?node-id=1935-5320',
        related: [
            {
                title: 'Навигация OTUS',
                href: './?path=/story/navigation-otus-experiment--playground',
            },
            {title: 'Токены', href: './?path=/story/foundations-colors--tokens'},
        ],
    },
};
