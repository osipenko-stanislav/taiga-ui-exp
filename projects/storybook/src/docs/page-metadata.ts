export const OTUS_PAGE_METADATA: Readonly<
    Record<
        string,
        {
            title: string;
            description: string;
            related: ReadonlyArray<{title: string; href: string}>;
            figmaUrl?: string | null;
            groups?: ReadonlyArray<{
                title: string;
                names: ReadonlyArray<string>;
                description?: string;
            }>;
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
            'Исходная палитра OTUS, из которой строятся семантические роли школ и тем.',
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
            'Связь глобальной палитры OTUS, семантических ролей и переменных Taiga UI.',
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
            'Кнопка запускает действие: отправляет форму, подтверждает выбор или открывает следующий шаг. Поддерживает разные размеры, оформление, иконки и состояние загрузки.',
        status: 'stable',
        sourceUrl:
            'https://github.com/taiga-family/taiga-ui/tree/main/projects/components/button',
        usageUrl: 'https://taiga-ui.dev/components/button',
        figmaUrl:
            'https://www.figma.com/design/EAeQbn3wkeqLwO5kxsFh7I/OTUS-Buttons?m=auto&t=6MRjfuPOHcxr6n1L-6',
        sections: [
            {
                title: 'Когда использовать',
                body: 'Используйте кнопку для действий, которые запускают переход, подтверждение или следующий шаг. Основное действие на странице — одна primary-кнопка; второстепенные действия — secondary или flat.',
            },
            {
                title: 'Анатомия',
                body: 'Кнопка состоит из контейнера, подписи и опциональных иконок. Минимальная кликабельная область — 44×44 px. Подпись — Medeo Medium: XS/S — 14/20 px, M/L — 16/24 px.',
            },
            {
                title: 'Токены',
                body: 'Кнопки наследуют семантические токены размеров и радиусов OTUS. Высоты и скругления задаются на уровне темы и переопределяются через CSS-переменные.',
                table: {
                    columns: ['Токен', 'Значение', 'Применение'],
                    rows: [
                        [
                            '--tui-height-xs',
                            '24 px',
                            'Компактные кнопки в тесных интерфейсах',
                        ],
                        [
                            '--tui-height-s',
                            '32 px',
                            'Кнопки в строках таблиц и тулбарах',
                        ],
                        ['--tui-height-m', '44 px', 'Основной размер в интерфейсе'],
                        [
                            '--tui-height-l',
                            '56 px',
                            'Крупные кнопки на лендингах и в онбординге',
                        ],
                        ['--tui-radius-m', '8 px', 'Скругление кнопок'],
                        [
                            '--tui-radius-xl',
                            '24 px',
                            'Полностью скруглённые кнопки',
                        ],
                    ],
                },
            },
        ],
        groups: [
            {
                title: 'Оформление',
                names: ['Secondary', 'With Icons'],
                description:
                    'Второстепенное действие и кнопка с иконками: контейнер, подпись и иконки по краям.',
            },
            {
                title: 'Состояния',
                names: ['Disabled', 'Loading', 'Hover', 'Active', 'Focus'],
                description:
                    'Кнопка поддерживает состояния недоступности, загрузки и интеракции: наведение, нажатие, фокус с клавиатуры.',
            },
        ],
        related: [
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
