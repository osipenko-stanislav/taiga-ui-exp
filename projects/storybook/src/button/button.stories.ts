import {type Meta, moduleMetadata, type StoryObj} from '@storybook/angular';
import {TuiButton} from '@taiga-ui/core';

import {TuiButtonStory} from './button.component';

const iconLabels = {
    '': 'Без иконки',
    '@otus.outline.plus-lined': 'Добавить',
    '@otus.outline.arrow-right-lined': 'Вправо',
    '@otus.outline.check-lined': 'Подтвердить',
    '@otus.outline.x-lined': 'Закрыть',
    '@otus.outline.heart-lined': 'Сердце',
    '@otus.outline.calendar-lined': 'Календарь',
    '@otus.outline.download-01-lined': 'Скачать',
    '@otus.outline.edit-01-lined': 'Редактировать',
    '@otus.outline.user-01-lined': 'Пользователь',
    '@otus.outline.trash-01-lined': 'Удалить',
};

const iconControl = {
    control: {type: 'select', labels: iconLabels},
    options: Object.keys(iconLabels),
} as const;

const meta = {
    id: 'components-button',
    title: 'Компоненты/Button',
    component: TuiButtonStory,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Кнопки: Medeo Medium, вес 500. XS и S: 14/20 px; M и L: 16/24 px. Заголовки: 600. Наборный текст: 400.',
            },
        },
    },
    args: {
        label: 'Continue',
        appearance: 'primary',
        size: 'l',
        disabled: false,
        loading: false,
        iconStart: '',
        iconEnd: '',
        state: null,
        focus: null,
    },
    argTypes: {
        label: {control: 'text'},
        appearance: {
            control: 'select',
            options: [
                'primary',
                'secondary',
                'secondary-grayscale',
                'outline',
                'outline-grayscale',
                'flat',
                'flat-grayscale',
                'accent',
                'destructive',
                'opposite',
            ],
        },
        size: {control: 'select', options: ['xs', 's', 'm', 'l']},
        disabled: {control: 'boolean'},
        loading: {control: 'boolean', description: 'TuiButtonLoading directive'},
        iconStart: iconControl,
        iconEnd: iconControl,
        state: {control: 'select', options: [null, 'hover', 'active', 'disabled']},
        focus: {control: 'select', options: [null, true, false]},
    },
} satisfies Meta<TuiButtonStory>;

export default meta;

type Story = StoryObj<TuiButtonStory>;

export const Playground: Story = {};
export const Secondary: Story = {args: {appearance: 'secondary'}};
export const Disabled: Story = {args: {disabled: true}};
export const Loading: Story = {args: {loading: true}};
export const WithIcons: Story = {
    args: {
        iconStart: '@otus.outline.plus-lined',
        iconEnd: '@otus.outline.arrow-right-lined',
    },
};

export const Hover: Story = {args: {state: 'hover'}};
export const Active: Story = {args: {state: 'active'}};
export const Focus: Story = {args: {focus: true}};

export const WithoutMotion: Story = {
    name: 'Без директивы otusMotion',
    parameters: {controls: {include: ['label']}},
    decorators: [moduleMetadata({imports: [TuiButton]})],
    render: ({label}) => ({
        props: {label},
        template: '<button tuiButton type="button">{{ label }}</button>',
    }),
};
