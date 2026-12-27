import {applicationConfig, type Meta, type StoryObj} from '@storybook/angular';
import {tuiBadgeOptionsProvider} from '@taiga-ui/kit';

import {TuiBadgeStory} from './badge.component';

const meta = {
    id: 'components-badges-badge',
    title: 'Компоненты/Badges/Badge',
    component: TuiBadgeStory,
    tags: ['autodocs'],
    parameters: {
        otus: {
            description:
                'Бейдж отмечает статус, категорию или количество рядом с объектом.',
            sections: [
                {
                    title: 'Когда использовать',
                    body: 'Подпишите состояние коротким словом, чтобы его можно было понять и без цвета.',
                },
            ],
            api: [
                {
                    name: 'size',
                    type: "'s' | 'm' | 'l' | 'xl'",
                    defaultValue: "'m'",
                    description: 'Задаёт размер компонента.',
                },
                {
                    name: 'appearance',
                    type: 'string',
                    defaultValue: "''",
                    description: 'Задаёт вариант оформления компонента.',
                },
            ],
            sourceUrl:
                'https://github.com/taiga-family/taiga-ui/tree/main/projects/kit/components/badge',
            usageUrl: 'https://taiga-ui.dev/components/badge',
            accessibilityUrl: 'https://www.w3.org/WAI/ARIA/apg/patterns/',
            references: [
                {
                    title: 'Примеры в Taiga UI',
                    href: 'https://taiga-ui.dev/components/badge',
                },
                {
                    title: 'Исходники Badge',
                    href: 'https://github.com/taiga-family/taiga-ui/tree/main/projects/kit/components/badge',
                },
            ],
            related: [
                {title: 'Обзор системы', href: './?path=/story/обзор-системы--all'},
                {title: 'Начало работы', href: './?path=/story/начало-работы--all'},
            ],
        },
        docs: {
            source: {
                language: 'html',
                code: '<span tuiBadge size="m">Taiga UI</span>',
            },
        },
    },
    args: {
        label: 'Taiga UI',
        appearance: '',
        size: 'm',
        iconStart: '',
        example: 'playground',
    },
    argTypes: {
        label: {control: 'text', description: 'Текст демонстрационного содержимого.'},
        appearance: {
            control: 'select',
            options: [
                '',
                'accent',
                'primary',
                'custom',
                'positive',
                'negative',
                'warning',
                'info',
                'neutral',
            ],
        },
        size: {control: 'select', options: ['s', 'm', 'l', 'xl']},
        iconStart: {control: 'text', description: 'Публичное имя иконки Taiga UI.'},
        example: {control: false, table: {disable: true}},
    },
} satisfies Meta<TuiBadgeStory>;

export default meta;

type Story = StoryObj<TuiBadgeStory>;

export const ApiPreview: Story = {name: 'Playground'};

export const Example1: Story = {
    name: 'Basic',
    args: {example: 'basic'},
    parameters: {
        docs: {
            description: {
                story: 'Один и тот же элемент показан в нескольких вариантах оформления.',
            },
            source: {
                language: 'html',
                code: '<span tuiBadge appearance="positive" tuiStatus>Success</span>',
            },
        },
    },
};

export const Example2: Story = {
    name: 'Sizes',
    args: {example: 'sizes'},
    parameters: {
        docs: {
            description: {
                story: 'Размер бейджа можно подобрать под высоту соседнего текста.',
            },
            source: {
                language: 'html',
                code: '<span tuiBadge appearance="primary" size="xl">x-large</span>',
            },
        },
    },
};

export const Example3: Story = {
    name: 'Content type',
    args: {example: 'content'},
    parameters: {
        docs: {
            description: {
                story: 'Внутри бейджа помещаются текст, иконка или изображение.',
            },
            source: {
                language: 'html',
                code: '<span tuiBadge iconStart="@otus.outline.box-lined">medium</span>',
            },
        },
    },
};

export const Example4: Story = {
    name: 'Long value',
    args: {example: 'long'},
    parameters: {
        docs: {
            description: {
                story: 'Длинную подпись можно сократить многоточием или плавно скрыть у края.',
            },
            source: {
                language: 'html',
                code: '<span tuiBadge size="xl"><div tuiFade>Very long value in badge</div></span>',
            },
        },
    },
};

export const Example5: Story = {
    name: 'Customization',
    args: {example: 'customization'},
    parameters: {
        docs: {
            description: {story: 'Собственные стили меняют внешний вид метки.'},
            source: {
                language: 'html',
                code: '<span tuiBadge appearance="custom" size="xl">10 000 000 $</span>',
            },
        },
    },
};

export const Example6: Story = {
    name: 'Options with DI',
    decorators: [
        applicationConfig({
            providers: [tuiBadgeOptionsProvider({appearance: 'primary'})],
        }),
    ],
    args: {example: 'options'},
    parameters: {
        docs: {
            description: {
                story: 'Общие настройки задают оформление сразу для нескольких бейджей.',
            },
            source: {language: 'html', code: '<span tuiBadge>10 000 000 $</span>'},
        },
    },
};
