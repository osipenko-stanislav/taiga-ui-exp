import {type ApiProperty} from './page-metadata';

interface ManualDocs {
    readonly selector: string;
    readonly description?: string;
    readonly sections?: readonly {title: string; body: string}[];
    readonly examples?: Readonly<Record<string, string>>;
    readonly api: readonly ApiProperty[];
    readonly references?: readonly {title: string; href: string}[];
    readonly status?: 'experimental';
    readonly accessibilityUrl?: string;
}

function property(
    name: string,
    type: string,
    defaultValue: string,
    description: string,
): ApiProperty {
    return {name, type, defaultValue, description};
}

function guide(body: string): ManualDocs['sections'] {
    return [{title: 'Когда использовать', body}];
}

function reference(title: string, id: string): ManualDocs['references'] {
    return [{title, href: './?path=/docs/' + id + '--docs'}];
}

const appearanceState = [
    property(
        'state',
        "'hover' | 'active' | 'disabled' | null",
        'null',
        'Фиксирует внешний вид элемента для демонстрации состояния.',
    ),
    property(
        'focus',
        'boolean | null',
        'null',
        'Показывает или скрывает рамку фокуса. При null фокусом управляет браузер.',
    ),
];
const size = "'s' | 'm' | 'l'";
const disabled = property(
    'disabled',
    'boolean',
    'false',
    'Отключает поле и исключает его из последовательности переходов по Tab.',
);

export const MANUAL_DOCS: Readonly<Record<string, ManualDocs>> = {
    'components-checkbox': {
        selector: 'storybook-checkbox',
        accessibilityUrl: 'https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/',
        references: reference('Группа флажков', 'form-toggles-checkbox'),
        api: [
            property(
                'label',
                'string',
                "'Accept terms'",
                'Подпись объясняет, с чем соглашается пользователь.',
            ),
            property(
                'checked',
                'boolean | null',
                'false',
                'Устанавливает отметку. Значение null обозначает частичный выбор.',
            ),
            property('size', "'s' | 'm'", "'m'", 'Задаёт размер флажка.'),
            disabled,
            property(
                'required',
                'boolean',
                'false',
                'Требует установить флажок для прохождения проверки формы.',
            ),
            ...appearanceState,
        ],
        examples: {
            checked: 'Флажок установлен. Повторное нажатие снимает отметку.',
            indeterminate:
                'Частичный выбор показывает, что в группе отмечены только некоторые пункты.',
            disabled:
                'Пользователь видит пустой флажок, но пока не может его установить.',
            'disabled-checked': 'Выбор виден, но изменить его нельзя.',
            invalid: 'Для отправки формы нужно подтвердить согласие.',
            hover: 'При наведении меняется оформление флажка.',
            active: 'Так выглядит флажок, пока пользователь удерживает кнопку мыши.',
            focus: 'Рамка отмечает флажок, который можно переключить пробелом.',
        },
    },
    'components-textfield': {
        selector: 'storybook-textfield',
        accessibilityUrl: 'https://www.w3.org/WAI/tutorials/forms/labels/',
        references: reference('Многострочный ввод', 'form-textarea'),
        api: [
            property('label', 'string', "'Technology'", 'Объясняет, что ввести в поле.'),
            property(
                'placeholder',
                'string',
                "'Enter a value'",
                'Показывает подсказку в пустом поле.',
            ),
            property('value', 'string', "''", 'Задаёт начальный текст поля.'),
            property('size', size, "'l'", 'Задаёт размер поля.'),
            property(
                'appearance',
                'string',
                "'textfield'",
                'Определяет оформление контейнера.',
            ),
            property(
                'cleaner',
                'boolean',
                'true',
                'Разрешает очистить значение одной кнопкой.',
            ),
            disabled,
            property(
                'readonly',
                'boolean',
                'false',
                'Запрещает редактирование, сохраняя возможность выделить текст.',
            ),
            property(
                'invalid',
                'boolean | null',
                'null',
                'При null состояние ошибки зависит от проверки формы.',
            ),
            property('iconStart', 'string', "''", 'Добавляет иконку перед значением.'),
            property('iconEnd', 'string', "''", 'Добавляет иконку после значения.'),
            ...appearanceState,
            property(
                'dropdown',
                'boolean',
                'false',
                'Добавляет список подсказок к полю.',
            ),
        ],
        examples: {
            filled: 'После ввода значения подпись остаётся над текстом.',
            disabled:
                'Поле показывает сохранённое значение и пропускается при переходе по Tab.',
            readonly: 'Значение можно выделить и скопировать.',
            invalid:
                'Оформление указывает на ошибку. Рядом с полем поясните, как её исправить.',
            valid: 'Значение прошло проверку. Поле можно редактировать дальше.',
            focus: 'Рамка показывает, в какое поле попадёт текст с клавиатуры.',
            'with-icons': 'Лупа обозначает поиск, а справа видна иконка настроек.',
            'with-dropdown':
                'Установите фокус в поле и нажмите стрелку вниз, чтобы открыть подсказки.',
        },
    },
    'site-kit-section-accordion': {
        selector: 'otus-site-section-accordion-example',
        description:
            'Номер помогает найти шаг в инструкции. Заголовок раскрывает пояснение.',
        sections: guide(
            'Соберите в один список вопросы или этапы поступления. Оставьте первый ответ открытым, если он нужен большинству читателей.',
        ),
        references: reference('Аккордеон', 'components-accordion'),
        api: [
            property('size', size, "'m'", 'Задаёт размер строки заголовка.'),
            property(
                'expanded',
                'boolean',
                'true',
                'Открывает ответ при загрузке страницы.',
            ),
            property(
                'loading',
                'boolean',
                'false',
                'Показывает силуэт раздела до загрузки текста.',
            ),
        ],
        examples: {
            small: 'Компактная строка подходит для длинного списка вопросов.',
            large: 'Крупный заголовок отделяет самостоятельный раздел.',
            collapsed: 'Нажмите на заголовок, чтобы прочитать инструкцию.',
            loading: 'На месте вопроса показан индикатор загрузки.',
        },
    },
    'layout-blockstatus-application': {
        selector: 'otus-application-status-example',
        sections: guide(
            'Покажите результат подачи заявки и следующий шаг. Если от пользователя ничего не требуется, достаточно сообщения о статусе.',
        ),
        references: reference('Статус', 'layout-blockstatus'),
        api: [
            property(
                'variant',
                "'two' | 'one' | 'none' | 'details' | 'step'",
                "'two'",
                'Выбирает набор действий и способ показа подробностей.',
            ),
        ],
        examples: {
            'one-action': 'Оставьте одну кнопку, если у заявки один следующий шаг.',
            'no-actions': 'Статус сообщает результат без дополнительных действий.',
            details: 'Раскройте блок, чтобы прочитать подробности.',
            step: 'Действия относятся к конкретному этапу заявки.',
        },
    },
    'layout-cards-promo': {
        selector: 'otus-promo-example',
        sections: guide(
            'Выберите баннер для одного предложения или карусель для нескольких. Главное действие должно быть доступно и на узком экране.',
        ),
        references: reference('Карусель', 'components-carousel'),
        api: [
            property(
                'variant',
                "'double' | 'figma' | 'single' | 'block' | 'stretch' | 'carousel' | 'bento' | 'loading'",
                "'double'",
                'Выбирает композицию баннера или состояние загрузки.',
            ),
            property(
                'withAction',
                'boolean',
                'true',
                'Показывает действие на компактной полосе.',
            ),
        ],
        examples: {
            'figma-banner': 'Пагинация показывает место баннера в подборке.',
            single: 'Одно предложение ведёт к целевому действию.',
            block: 'Фоновое изображение занимает всю площадь баннера.',
            stretch: 'Узкая полоса помещается между разделами страницы.',
            carousel: 'Переключайте баннеры в пределах одного блока.',
            bento: 'На узком экране прокручивайте карточки внутри секции.',
            loading: 'Силуэт резервирует место до появления баннеров.',
            'stretch-without-action':
                'Информационная полоса содержит сообщение без ссылки.',
        },
    },
    'layout-cards-otus-compositions': {
        selector: 'otus-site-card-example',
        sections: guide(
            'Сопоставляйте карточки одного типа в общем списке. Вынесите отдельные действия в кнопки, если у карточки несколько целей.',
        ),
        references: reference('Большая карточка', 'layout-cards-large'),
        api: [
            property(
                'variant',
                "'event' | 'event-summary' | 'event-title' | 'actions' | 'course' | 'profile' | 'basic' | 'benefit' | 'roadmap' | 'stretch'",
                "'event'",
                'Выбирает содержание и расположение элементов.',
            ),
            property(
                'appearance',
                "'plain' | 'border' | 'line'",
                "'plain'",
                'Задаёт рамку или разделитель.',
            ),
            property(
                'profileSize',
                "'regular' | 'wide'",
                "'regular'",
                'Задаёт ширину профиля.',
            ),
            property(
                'profileTitleOnly',
                'boolean',
                'false',
                'Оставляет в подписи только имя.',
            ),
        ],
        examples: {
            'event-summary':
                'Краткое описание события помещается в список без иллюстраций.',
            actions:
                'У события несколько действий. Для каждого предусмотрена отдельная кнопка.',
            course: 'Название и сведения о курсе помогают сравнить программы.',
            profile: 'Профиль объединяет фотографию и сведения о человеке.',
            'profile-wide':
                'Широкая карточка оставляет больше места для сведений о человеке.',
            'profile-title': 'Под фотографией остаётся только имя.',
            'event-title': 'Название события служит основным ориентиром.',
            basic: 'Базовая карточка объединяет связанные данные.',
            bordered: 'Рамка отделяет карточку от соседних элементов.',
            separated: 'Линия разделяет части карточки.',
            benefit: 'Выделите одно преимущество программы.',
            roadmap: 'Действие помогает перейти к следующему шагу.',
            stretch: 'Рядом с описанием программы показан её руководитель.',
        },
    },
    'components-carousel-media-gallery': {
        selector: 'tui-gallery-slider',
        sections: guide(
            'Объедините фотографии и видео одного объекта. Для каждого изображения укажите альтернативный текст, для ролика — обложку.',
        ),
        references: reference('Карусель', 'components-carousel'),
        api: [
            property(
                'items',
                'readonly TuiGallerySliderItem[]',
                '4 материала',
                'Содержит изображения и видео в порядке показа.',
            ),
            property(
                'autoplay',
                'boolean',
                'true',
                'Запускает активный ролик без звука.',
            ),
            property(
                'label',
                'string',
                "'Галерея кампуса'",
                'Задаёт доступное название галереи.',
            ),
            property('index', 'number', '0', 'Выбирает слайд по индексу с нуля.'),
        ],
        examples: {
            photos: 'Подписи переключают фотографии помещений.',
            videos: 'После окончания ролика галерея переходит к следующему слайду.',
            empty: 'Список материалов пуст.',
            invalid:
                'Пример показывает, что увидит пользователь, если изображение недоступно.',
        },
    },
    'site-kit-navigation': {
        selector: 'otus-site-navigation-example',
        description:
            'Меню объединяет ссылки на разделы сайта и открывает диалог поверх страницы.',
        sections: guide(
            'Разместите основные разделы в шапке. На небольшом экране проверьте, как открывается и закрывается меню.',
        ),
        references: reference('Навигация OTUS', 'navigation-otus-experiment'),
        api: [
            property(
                'showHeader',
                'boolean',
                'true',
                'Показывает шапку сайта вместе с примером диалога.',
            ),
        ],
        examples: {
            mobile: 'Откройте пример в мобильном режиме, чтобы проверить компактное меню.',
            dialog: 'Диалог открывается отдельно от шапки сайта.',
            'mobile-dialog': 'На узком экране проверьте доступность кнопки закрытия.',
        },
    },
    'components-timeline-process': {
        selector: 'otus-process-example',
        sections: guide(
            'Покажите последовательность этапов, если человеку важно знать, что уже завершено и что предстоит сделать.',
        ),
        references: reference('Шаги', 'navigation-stepper'),
        api: [
            property(
                'currentIndex',
                'number | null',
                '2',
                'Задаёт индекс текущего этапа с нуля. При null этап не выделен.',
            ),
            property('empty', 'boolean', 'false', 'Показывает процесс без этапов.'),
            property(
                'endMarker',
                "'none' | 'empty' | 'filled'",
                "'empty'",
                'Определяет вид последней отметки.',
            ),
            property(
                'showSubtitle',
                'boolean',
                'true',
                'Показывает пояснение к текущему этапу.',
            ),
            property(
                'withAccordion',
                'boolean',
                'false',
                'Добавляет раскрываемый блок с действием.',
            ),
        ],
        examples: {
            'no-current': 'Этапы перечислены без отметки текущего шага.',
            last: 'Выделен последний шаг процесса.',
            mobile: 'На узком экране текущий этап попадает в видимую область.',
            empty: 'Процесс пока не содержит шагов.',
            'no-end-marker': 'Линия заканчивается без дополнительной отметки.',
            'filled-marker': 'Закрашенная отметка выделяет конец линии.',
            'no-subtitle': 'Текущий этап обозначен без видимой подписи.',
            'with-action': 'Раскройте этап, чтобы выбрать дату.',
        },
    },
    'univer-site-registration': {
        selector: 'otus-site-registration',
        description:
            'Форма собирает данные участника грантового конкурса на странице или в диалоге.',
        sections: guide(
            'Разместите форму на странице регистрации. Если человек читает условия конкурса, откройте форму по кнопке, чтобы сохранить место на странице.',
        ),
        references: reference('Диалог', 'components-modals-dialog'),
        accessibilityUrl: 'https://www.w3.org/WAI/tutorials/forms/',
        api: [
            property(
                'inDialog',
                'boolean',
                'false',
                'Открывает форму в диалоге по кнопке «Открыть регистрацию».',
            ),
        ],
        examples: {
            dialog: 'Откройте диалог и проверьте, как форма сообщает о незаполненных полях.',
        },
    },
    'univer-site-sections': {
        selector: 'otus-univer-sections',
        description:
            'Секции помогают собрать страницу программы от первого экрана до контактов и подвала.',
        sections: guide(
            'Начните с названия программы и основного действия. Затем покажите содержание, команду и этапы поступления. В конце ответьте на вопросы и оставьте контакты.',
        ),
        references: reference('Регистрация', 'univer-site-registration'),
        api: [
            property(
                'section',
                "'hero' | 'hero-media' | 'hero-background' | 'heading' | 'news' | 'team' | 'roadmap' | 'grid' | 'split' | 'beam' | 'stairs' | 'gallery' | 'partners' | 'faq' | 'map' | 'contact' | 'footer'",
                "'hero'",
                'Выбирает секцию страницы.',
            ),
            property(
                'openQuestions',
                'boolean',
                'false',
                'Раскрывает ответы при первом показе списка вопросов.',
            ),
            property(
                'alternateGallery',
                'boolean',
                'false',
                'Меняет расположение изображений в галерее.',
            ),
        ],
        examples: {
            'hero-media': 'Изображение дополняет вводный текст и основное действие.',
            'hero-background': 'Заголовок расположен поверх фонового изображения.',
            heading: 'Заголовок обозначает начало нового раздела.',
            news: 'Карточки объединяют публикации в ленту.',
            team: 'Фотографии и подписи знакомят с участниками команды.',
            roadmap: 'Последовательность шагов объясняет путь от заявки до поступления.',
            'content-grid': 'Сетка помогает сравнить равнозначные материалы.',
            'content-split': 'Две колонки связывают пояснение с иллюстрацией.',
            'content-beam': 'Вертикальный список задаёт порядок чтения.',
            'content-stairs': 'Секция связывает направления с преподавателями.',
            gallery: 'Фотографии собраны в сетку.',
            'gallery-alternate': 'Второй вариант меняет расположение фотографий.',
            partners: 'Логотипы представляют организации-партнёры.',
            faq: 'Нажмите на вопрос, чтобы открыть ответ.',
            'faq-expanded': 'Ответы открыты при загрузке секции.',
            map: 'Карта показывает расположение кампусов.',
            contact: 'Контакты помогают выбрать способ связи.',
            footer: 'Ссылки внизу страницы ведут к другим разделам сайта.',
        },
    },
    'navigation-tabs-otus-experimental': {
        selector: 'otus-tabs-story',
        status: 'experimental',
        sections: guide(
            'Разделите связанное содержимое на вкладки, если пользователю достаточно видеть один раздел за раз. На узком экране проверьте доступность длинных названий.',
        ),
        accessibilityUrl: 'https://www.w3.org/WAI/ARIA/apg/patterns/tabs/',
        references: reference('Вкладки Taiga UI', 'navigation-tabs'),
        api: [
            property('size', 'TuiSizeL', "'l'", 'Задаёт размер вкладок.'),
            property(
                'appearance',
                "'primary' | 'accent'",
                "'accent'",
                'Задаёт оформление активной вкладки.',
            ),
        ],
    },
    'navigation-otus-experiment': {
        selector: 'otus-navigation-story',
        status: 'experimental',
        sections: guide(
            'Выберите набор ссылок по роли пользователя. Разместите основные разделы в шапке, а группы рабочих инструментов в боковом меню.',
        ),
        references: reference('Вкладки OTUS', 'navigation-tabs-otus-experimental'),
        api: [
            property(
                'zone',
                "'public' | 'applicant' | 'student' | 'employee'",
                "'student'",
                'Выбирает набор разделов для роли пользователя.',
            ),
            property(
                'layout',
                "'header' | 'sidebar'",
                "'header'",
                'Определяет расположение меню.',
            ),
            property('size', size, "'m'", 'Задаёт размер кнопок.'),
            property('sidebarExpanded', 'boolean', 'true', 'Раскрывает боковое меню.'),
            property(
                'showSearch',
                'boolean',
                'true',
                'Показывает поиск, если он доступен для роли.',
            ),
            property('showNotifications', 'boolean', 'true', 'Показывает уведомления.'),
            property('showLanguage', 'boolean', 'true', 'Показывает выбор языка.'),
            property(
                'configuration',
                'TuiOtusNavigationPreset | null',
                'null',
                'Переопределяет набор ссылок и инструментов.',
            ),
            property(
                'toolGroups',
                'typeof TOOL_GROUPS',
                'TOOL_GROUPS',
                'Задаёт группы инструментов в меню.',
            ),
            property(
                'configurable',
                'boolean',
                'true',
                'Показывает настройки в Playground.',
            ),
        ],
        examples: {
            public: 'Посетитель видит разделы открытого сайта.',
            applicant: 'Меню объединяет разделы для поступающих.',
            student: 'В шапке собраны сервисы студента.',
            employee: 'Меню даёт доступ к рабочим сервисам сотрудника.',
            tools: 'Боковое меню группирует инструменты по назначению.',
        },
    },
    'overview-catalog': {
        selector: 'tui-foundations-story',
        description: 'Каталог помогает найти компонент и перейти к его примерам.',
        sections: guide(
            'Откройте нужную группу и выберите компонент, чтобы посмотреть варианты и параметры.',
        ),
        api: [
            property(
                'section',
                'TuiFoundationSection',
                "'overview'",
                'Выбирает раздел обзора.',
            ),
        ],
        references: reference('Кнопка', 'components-button'),
    },
};
