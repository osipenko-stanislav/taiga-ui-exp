import {type Meta, type StoryObj} from '@storybook/angular';

import component1 from '!./components-table-example1.component.ts?otus-source';
import component2 from '!./components-table-example2.component.ts?otus-source';
import component3 from '!./components-table-example3.component.ts?otus-source';
import component4 from '!./components-table-example4.component.ts?otus-source';
import component5 from '!./components-table-example5.component.ts?otus-source';
import component6 from '!./components-table-example6.component.ts?otus-source';
import component7 from '!./components-table-example7.component.ts?otus-source';
import component8 from '!./components-table-example8.component.ts?otus-source';
import component9 from '!./components-table-example9.component.ts?otus-source';
import component10 from '!./components-table-example10.component.ts?otus-source';
import component11 from '!./components-table-example11.component.ts?otus-source';
import component0 from '!./components-table-playground.component.ts?otus-source';

import {TuiExampleStory} from '../example/example.component';
import {exampleSource} from '../site-examples/source';
import source1 from './components-table-example1.component.html?otus-source';
import source2 from './components-table-example2.component.html?otus-source';
import source3 from './components-table-example3.component.html?otus-source';
import source4 from './components-table-example4.component.html?otus-source';
import source5 from './components-table-example5.component.html?otus-source';
import source6 from './components-table-example6.component.html?otus-source';
import source7 from './components-table-example7.component.html?otus-source';
import source8 from './components-table-example8.component.html?otus-source';
import source9 from './components-table-example9.component.html?otus-source';
import source10 from './components-table-example10.component.html?otus-source';
import source11 from './components-table-example11.component.html?otus-source';
import source0 from './components-table-playground.component.html?otus-source';

const meta = {
    id: 'components-table-table',
    title: 'Компоненты/Table/Table',
    component: TuiExampleStory,
    tags: ['autodocs'],
    parameters: {
        otus: {
            description:
                'Преподавателю нужно узнать, кто сдал проект, чью работу пора проверить и\u00A0кому отправить напоминание. В\u00A0ведомости он видит рядом имя студента, срок, статус работы и\u00A0оценку. В\u00A0строке преподаватель видит результат одного студента, а\u00A0в\u00A0столбце с\u00A0оценками может сравнить баллы всей группы.',
            sections: [
                {
                    title: 'Когда нужна таблица',
                    body: 'Выбирайте Table, когда нужно сравнить несколько записей по одним и\u00A0тем же признакам. Для выбора одного курса из перечня подойдёт Select, для списка ближайших занятий\u00A0— список с\u00A0датами. Если студент выбирает проект по описанию, требованиям и\u00A0составу команды, оставьте место для подробностей в\u00A0карточке. Чтобы проверить свой выбор, назовите два значения, которые человеку важно видеть рядом.',
                },
                {
                    title: 'Анатомия таблицы и смысл строки',
                    body: 'Сначала решите, что сравнивает преподаватель. В\u00A0итоговой ведомости одна строка соответствует студенту, в\u00A0журнале пересдач\u00A0— отдельной попытке. Если отправлять напоминание по каждой попытке, один студент может получить несколько писем. Укажите курс и\u00A0группу в\u00A0названии таблицы, в\u00A0заголовках столбцов\u00A0— признаки и\u00A0общие единицы измерения. В\u00A0начале строки поставьте имя, рядом\u00A0— сведения, от которых зависит решение. В\u00A0конце оставьте действия с\u00A0этой записью.',
                },
                {
                    title: 'Как заполнить ячейки',
                    body: 'В\u00A0пределах одного столбца сохраняйте смысл, формат и\u00A0порядок частей. Так в\u00A0столбце со сроками легче заметить просроченную работу. В\u00A0примерах ниже преподаватель проверяет проекты группы.',
                },
                {
                    title: 'Как сохранить читаемость',
                    body: 'Выровняйте текст по левому краю, сравниваемые числа\u00A0— по правому. Заголовок выровняйте так же, как значения под ним. Дайте названию проекта свободное место, а\u00A0дату и\u00A0короткую оценку по возможности оставляйте на одной строке. Если приходится сокращать текст, обеспечьте доступ к\u00A0полной версии с\u00A0клавиатуры и\u00A0на сенсорном экране. Например, выводите полное название в\u00A0подробностях строки.',
                },
                {
                    title: 'Как выбрать плотность',
                    body: 'Попробуйте размер s для коротких однострочных значений, m для обычного списка и\u00A0l для строк с\u00A0пояснениями или несколькими элементами управления. Проверьте самый длинный заголовок и\u00A0строку с\u00A0ошибкой. Если кнопки трудно нажимать по отдельности, увеличьте размер или перенесите второстепенные действия в\u00A0меню.',
                },
                {
                    title: 'Что делает Table и\u00A0что берёт на себя приложение',
                    body: 'Подключите TuiTable из @taiga-ui/addon-table. На элементе table укажите tuiTable. В\u00A0шаблоне с\u00A0динамическими столбцами задайте их ключи и\u00A0порядок через columns, свяжите заголовки и\u00A0ячейки по ключам. Для локальной сортировки задайте на таблице функцию сравнения через sorter и\u00A0направление через direction. Перед выводом строк передайте массив в\u00A0канал tuiTableSort. OTUS задаёт оформление через общую тему. Поле поиска, флажки, кнопки и\u00A0пагинацию подключайте отдельно. Приложение хранит выбор, запрашивает данные и\u00A0проверяет права на действие.',
                },
                {
                    title: 'Как найти нужные работы',
                    body: 'Поиск по фамилии помогает найти конкретного студента. Фильтр «На проверке» оставляет работы, которые требуют внимания. Сортировка по дате сдачи показывает, кто ждёт дольше. При сортировке используйте исходные значения дат и\u00A0баллов. Если сравнивать баллы как строки, «100» может оказаться раньше «24». Покажите активные условия и\u00A0дайте возможность сбросить их.',
                },
                {
                    title: 'Как выбрать адресатов',
                    body: 'Подпишите общий флажок «Выбрать всех на странице». Когда выбрана часть строк, переведите общий флажок в\u00A0промежуточное состояние. Для выбора всех результатов поиска предложите отдельную команду и\u00A0укажите число адресатов. Храните выбор по стабильным идентификаторам записей. После сортировки позиция студента может измениться. Если фильтр скрыл выбранные строки, перед отправкой покажите, сколько человек всё ещё получат письмо, и\u00A0дайте снять выбор.',
                },
                {
                    title: 'Переход, раскрытие и\u00A0правка',
                    body: 'Для перехода к\u00A0работе используйте ссылку с\u00A0её названием. Короткий комментарий проверяющего можно раскрыть под строкой, сохранив рядом оценку. Свяжите кнопку с\u00A0областью подробностей и\u00A0укажите на кнопке через aria-expanded, раскрыты ли подробности. Для правки балла откройте поле с\u00A0именем студента и\u00A0допустимым диапазоном. Предусмотрите сохранение и\u00A0отмену. Если сервер отклонил оценку, оставьте введённое число и\u00A0объясните рядом с\u00A0полем, что исправить.',
                },
                {
                    title: 'Почему нет строк',
                    body: 'От причины зависит следующий шаг. Различайте эти случаи в\u00A0состоянии приложения. Если обновление заняло время, оставьте видимыми заголовки и\u00A0выбранные условия.',
                    table: {
                        columns: [
                            'Ситуация',
                            'Что видит преподаватель',
                            'Что можно сделать',
                        ],
                        rows: [
                            [
                                'Первый запрос',
                                '«Загружаем ведомость»',
                                'Дождаться ответа. Сообщение о\u00A0пустой группе может ввести в\u00A0заблуждение.',
                            ],
                            [
                                'Группа пуста',
                                '«В группе пока нет студентов»',
                                'Проверить группу или добавить студентов, если есть такое право.',
                            ],
                            [
                                'Нет совпадений',
                                '«В этой группе нет работ со статусом „На проверке“»',
                                'Снять фильтр и\u00A0увидеть остальные работы.',
                            ],
                            [
                                'Ошибка запроса',
                                '«Не удалось загрузить ведомость»',
                                'Повторить запрос с\u00A0теми же условиями. Если остались прежние данные, указать, что они могли устареть.',
                            ],
                        ],
                    },
                },
                {
                    title: 'Когда записей много',
                    body: 'Сначала примените поиск и\u00A0фильтры ко всей выборке, затем отсортируйте результат и\u00A0только потом возьмите записи для нужной страницы. Если браузер получил одну страницу, передайте условия серверу. Иначе самая ранняя работа на экране может оказаться далеко не первой в\u00A0очереди. При смене фильтра вернитесь к\u00A0первой странице. Для одинаковых дат добавьте второй ключ сортировки, например идентификатор работы, чтобы при переходе между страницами порядок оставался стабильным.',
                },
                {
                    title: 'Как читать широкую ведомость',
                    body: 'При вертикальной прокрутке оставьте в\u00A0поле зрения заголовки, при горизонтальной\u00A0— столбец, по которому узнают запись. На узком экране проверьте, помещается ли рядом с\u00A0закреплённым именем хотя бы одно сравниваемое значение. Если места мало, снимите закрепление или вынесите второстепенные данные в\u00A0подробности. Ограничьте горизонтальную прокрутку областью таблицы, чтобы заголовок страницы и\u00A0фильтры оставались на месте.',
                },
                {
                    title: 'Как проверить доступность',
                    body: 'Задайте таблице имя через caption или свяжите её с\u00A0видимым заголовком через aria-labelledby. Используйте th для заголовков и\u00A0укажите область их действия через scope. На заголовке отсортированного столбца задайте aria-sort со значением ascending или descending. При смене столбца уберите атрибут с\u00A0прежнего заголовка. Пройдите по ссылкам, кнопкам и\u00A0полям клавишей Tab. Фокус должен оставаться видимым при прокрутке таблицы. Проверьте, что закреплённая шапка не перекрывает активный элемент. После закрытия меню верните его к\u00A0кнопке строки. Сообщайте о\u00A0результате массового действия текстом, доступным программе экранного доступа.',
                },
            ],
            api: [
                {
                    name: 'table[tuiTable] · columns',
                    type: 'readonly (string | keyof T)[]',
                    defaultValue: '[]',
                    description:
                        'Ключи и порядок динамических столбцов. Для статической разметки порядок задаёт шаблон.',
                },
                {
                    name: 'table[tuiTable] · size',
                    type: "'s' | 'm' | 'l'",
                    defaultValue: "'m'",
                    description:
                        'Плотность ячеек. Начальное значение задают настройки таблицы.',
                },
                {
                    name: 'table[tuiTable] · sorter',
                    type: 'TuiComparator<T>',
                    defaultValue: 'Сравнение без переупорядочения',
                    description:
                        'Сравнивает записи для tuiTableSort. Изменения передаёт sorterChange.',
                },
                {
                    name: 'table[tuiTable] · direction',
                    type: 'TuiSortDirection',
                    defaultValue: '1',
                    description:
                        '1 — по возрастанию, −1 — по убыванию. Поддерживает directionChange.',
                },
                {
                    name: 'table[tuiTable] · sortChange',
                    type: 'TuiTableSortChange<T>',
                    defaultValue: 'Событие',
                    description:
                        'Передаёт sortComparator и sortDirection. Для запроса по ключу используйте отдельную директиву tuiSortBy и событие tuiSortChange.',
                },
                {
                    name: 'th[tuiTh] · sorter',
                    type: 'TuiComparator<T> | null',
                    defaultValue: 'Зависит от tuiHead',
                    description:
                        'Сравнивает по ключу динамического заголовка. null отключает сортировку столбца.',
                },
                {
                    name: 'th[tuiTh] · sticky',
                    type: 'boolean',
                    defaultValue: 'false',
                    description:
                        'Закрепляет столбец при горизонтальной прокрутке. Проверьте ширину оставшейся области.',
                },
                {
                    name: 'th[tuiTh] · resizable',
                    type: 'boolean',
                    defaultValue: 'false',
                    description:
                        'Разрешает менять ширину. minWidth и maxWidth задают границы в пикселях.',
                },
                {
                    name: 'tbody[tuiTbody] · data',
                    type: 'readonly T[]',
                    defaultValue: '[]',
                    description: 'Данные группы. Строки выводит шаблон.',
                },
                {
                    name: 'tbody[tuiTbody] · heading',
                    type: 'PolymorpheusContent',
                    defaultValue: 'undefined',
                    description: 'Заголовок группы строк.',
                },
                {
                    name: 'tbody[tuiTbody] · open',
                    type: 'boolean',
                    defaultValue: 'true',
                    description:
                        'Управляет раскрытием группы. Изменения передаёт openChange.',
                },
            ],
            sourceUrl:
                'https://github.com/taiga-family/taiga-ui/tree/main/projects/demo/src/pages/components/table',
            usageUrl: 'https://taiga-ui.dev/components/table',
            accessibilityUrl: 'https://www.w3.org/WAI/tutorials/tables/',
            references: [
                {
                    title: 'Примеры в Taiga UI',
                    href: 'https://taiga-ui.dev/components/table',
                },
                {
                    title: 'Исходники примеров',
                    href: 'https://github.com/taiga-family/taiga-ui/tree/main/projects/demo/src/pages/components/table/index.ts',
                },
            ],
            figmaUrl: null,
            related: [
                {
                    title: 'Галерея ячеек',
                    href: './?path=/story/components-table-table--cell-gallery',
                },
                {title: 'Обзор системы', href: './?path=/story/обзор-системы--all'},
                {title: 'Начало работы', href: './?path=/story/начало-работы--all'},
            ],
        },
    },

    render: (args, {loaded}) => ({
        props: {example: loaded['example'], exampleInputs: args},
    }),
} satisfies Meta<TuiExampleStory>;
export default meta;

type Story = StoryObj<{size?: 'l' | 'm' | 's'; direction?: -1 | 1}>;
export const Playground: Story = {
    name: 'Playground',
    loaders: [
        async () => ({
            example: (await import('./components-table-playground.component')).default,
        }),
    ],
    args: {size: 'm', direction: 1},
    argTypes: {
        size: {control: 'select', options: ['s', 'm', 'l']},
        direction: {
            control: {type: 'radio', labels: {1: 'По возрастанию', '-1': 'По убыванию'}},
            options: [1, -1],
        },
    },
    parameters: {
        catalog: {kind: 'playground', route: '/components/table'},
        docs: {
            description: {
                story: 'Измените size и direction в Controls. Баллы сортируются по числовому значению.',
            },
            ...(exampleSource(component0, source0, '').docs as object),
        },
    },
};

export const CellGallery: Story = {
    name: 'Галерея ячеек',
    loaders: [
        async () => ({
            example: (await import('./components-table-cell-gallery.component')).default,
        }),
    ],
    parameters: {
        controls: {disable: true},
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Сравните содержимое ячеек. Попробуйте выбрать студента, открыть работу и изменить балл.',
            },
        },
    },
};

export const Example1: Story = {
    name: 'Оценки и состояния ведомости',
    loaders: [
        async () => ({
            example: (await import('./components-table-example1.component')).default,
        }),
    ],
    parameters: {
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Сравните нулевой балл с отсутствующей оценкой. Кнопки над таблицей воспроизводят состояния запроса без обращения к серверу.',
            },
            ...(exampleSource(component1, source1, '').docs as object),
        },
    },
};

export const Example2: Story = {
    name: 'Проекты и выбор адресатов',
    loaders: [
        async () => ({
            example: (await import('./components-table-example2.component')).default,
        }),
    ],
    parameters: {
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Выберите несколько проектов. Ссылка под таблицей открывает почтовый клиент и передаёт адреса в скрытую копию. Ссылка в строке относится только к её автору.',
            },
            ...(exampleSource(component2, source2, '').docs as object),
        },
    },
};

export const Example3: Story = {
    name: 'Правка сметы лаборатории',
    loaders: [
        async () => ({
            example: (await import('./components-table-example3.component')).default,
        }),
    ],
    parameters: {
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Измените количество или цену в смете. Сумма пересчитывается в строке. Правки хранятся в памяти примера.',
            },
            ...(exampleSource(component3, source3, '').docs as object),
        },
    },
};

export const Example4: Story = {
    name: 'Поиск и сортировка заявок',
    loaders: [
        async () => ({
            example: (await import('./components-table-example4.component')).default,
        }),
    ],
    parameters: {
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Возраст ограничивает весь набор заявок, поиск действует на текущей странице. Задержка ответа имитирует запрос к серверу.',
            },
            ...(exampleSource(component4, source4, '').docs as object),
        },
    },
};

export const Example5: Story = {
    name: 'Виртуальная прокрутка',
    loaders: [
        async () => ({
            example: (await import('./components-table-example5.component')).default,
        }),
    ],
    parameters: {
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Angular CDK добавляет строки по мере прокрутки. Данные уже в памяти. Режим appendOnly сохраняет просмотренные строки в DOM.',
            },
            ...(exampleSource(component5, source5, '').docs as object),
        },
    },
};

export const Example6: Story = {
    name: 'Состав ведомости',
    loaders: [
        async () => ({
            example: (await import('./components-table-example6.component')).default,
        }),
    ],
    parameters: {
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Добавьте модуль или студента. Ключи столбцов определяют порядок заголовков и ячеек.',
            },
            ...(exampleSource(component6, source6, '').docs as object),
        },
    },
};

export const Example7: Story = {
    name: 'Страницы заявок',
    loaders: [
        async () => ({
            example: (await import('./components-table-example7.component')).default,
        }),
    ],
    parameters: {
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Перейдите на последнюю страницу и смените число записей. Список вернётся к первой странице.',
            },
            ...(exampleSource(component7, source7, '').docs as object),
        },
    },
};

export const Example8: Story = {
    name: 'Ширина столбцов',
    loaders: [
        async () => ({
            example: (await import('./components-table-example8.component')).default,
        }),
    ],
    parameters: {
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Потяните границу заголовка. Пределы ширины заданы отдельно для каждого столбца.',
            },
            ...(exampleSource(component8, source8, '').docs as object),
        },
    },
};

export const Example9: Story = {
    name: 'Этапы задания',
    loaders: [
        async () => ({
            example: (await import('./components-table-example9.component')).default,
        }),
    ],
    parameters: {
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Раскройте задание, чтобы сверить сроки этапов. У экзамена нет этапов.',
            },
            ...(exampleSource(component9, source9, '').docs as object),
        },
    },
};

export const Example10: Story = {
    name: 'Бюджет по направлениям',
    loaders: [
        async () => ({
            example: (await import('./components-table-example10.component')).default,
        }),
    ],
    parameters: {
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Сравните раскрытие группы средствами таблицы и управление из приложения. Итог виден и у свёрнутой группы.',
            },
            ...(exampleSource(component10, source10, '').docs as object),
        },
    },
};

export const Example11: Story = {
    name: 'Поля формы в ячейках',
    loaders: [
        async () => ({
            example: (await import('./components-table-example11.component')).default,
        }),
    ],
    parameters: {
        catalog: {kind: 'example', route: '/components/table'},
        docs: {
            description: {
                story: 'Сравните поля в строках фиксированной и переменной высоты. Проверьте, помещаются ли выбранные значения.',
            },
            ...(exampleSource(component11, source11, '').docs as object),
        },
    },
};
