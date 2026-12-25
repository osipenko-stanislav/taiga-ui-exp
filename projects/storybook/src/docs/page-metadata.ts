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
