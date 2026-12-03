export const OTUS_PAGE_METADATA: Readonly<
    Record<
        string,
        {
            title: string;
            description: string;
            related: ReadonlyArray<{title: string; href: string}>;
            figmaUrl?: string | null;
            groups?: ReadonlyArray<{title: string; names: ReadonlyArray<string>}>;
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
        figmaUrl:
            'https://www.figma.com/design/EAeQbn3wkeqLwO5kxsFh7I/OTUS-Buttons?m=auto&t=6MRjfuPOHcxr6n1L-6',
        related: [
            {title: 'Link', href: './?path=/docs/components-link--docs'},
            {
                title: 'ButtonGroup',
                href: './?path=/docs/components-buttons-buttongroup--docs',
            },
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
            {title: 'Токены', href: './?path=/story/основы-цвета-токены--tokens'},
        ],
    },
};
