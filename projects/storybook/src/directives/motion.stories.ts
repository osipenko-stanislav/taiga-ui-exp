import {type Meta, type StoryObj} from '@storybook/angular';

import {applicationSource, MotionExample, motionSource} from './motion.component';

const control = {
    options: ['inherit', 'minimal', 'medium', 'expressive', 'none'],
    control: {type: 'select', labels: {inherit: 'Наследовать', none: 'None'}},
} as const;

const defaults = {
    example: 'nested',
    region: 'expressive',
    nested: 'medium',
    button: 'none',
} as const;

const meta = {
    id: 'directives-motion',
    title: 'Directives/Motion',
    component: MotionExample,
    tags: ['autodocs'],
    args: defaults,
    argTypes: {
        region: {...control, name: 'Область'},
        nested: {...control, name: 'Вложенная область'},
        button: {...control, name: 'Кнопка «Отмена»'},
        example: {table: {disable: true}},
        showCode: {table: {disable: true}},
        application: {table: {disable: true}},
    },
    render: (args, context) => ({
        props: {
            ...args,
            showCode: context.viewMode === 'story',
            application: context.globals.motion,
        },
    }),
} satisfies Meta<MotionExample>;

export default meta;

type Story = StoryObj<MotionExample>;

function example(
    args: NonNullable<Story['args']>,
    description: string,
    controls: Array<'region' | 'nested' | 'button'>,
): Story {
    const {example, region, nested, button} = {...defaults, ...args};

    return {
        args,
        argTypes: {
            region: {table: {disable: !controls.includes('region')}},
            nested: {table: {disable: !controls.includes('nested')}},
            button: {table: {disable: !controls.includes('button')}},
        },
        parameters: {
            docs: {
                description: {story: description},
                source: {
                    language: 'html',
                    code: motionSource(example, region, nested, button),
                },
            },
        },
    };
}

export const Playground: Story = example(
    {},
    'Меняйте настройки области и кнопки в Controls. Наведите указатель на кнопки или перейдите к ним клавишей Tab.',
    ['region', 'nested', 'button'],
);

export const Global: Story = {
    name: 'Настройка приложения',
    args: {example: 'global'},
    parameters: {
        controls: {disable: true},
        docs: {
            description: {
                story: 'Кнопка наследует общую настройку. В Storybook её можно менять в меню Motion на панели инструментов.',
            },
            source: {
                language: 'typescript',
                code: applicationSource('medium'),
            },
        },
    },
};

export const Region: Story = {
    name: 'Область интерфейса',
    ...example(
        {example: 'region'},
        'Секция задаёт уровень для всех кнопок внутри. У кнопки «Продолжить» нет собственной настройки.',
        ['region'],
    ),
};

export const Nested: Story = {
    name: 'Вложенные области',
    ...example(
        {button: 'inherit'},
        '«Сохранить» наследует настройку внешней секции. Обе кнопки в рамке наследуют настройку внутренней секции.',
        ['region', 'nested'],
    ),
};

export const Exception: Story = {
    name: 'Исключение для кнопки',
    ...example(
        {example: 'button'},
        '«Продолжить» наследует уровень секции. У кнопки «Отмена» эффекты отключены. Выберите для неё другой уровень или верните наследование.',
        ['region', 'button'],
    ),
};

export const Unsupported: Story = {
    name: 'Компонент без адаптера',
    ...example(
        {example: 'unsupported'},
        'Секция передаёт настройку кнопке. У флажка нет адаптера Motion, поэтому он сохраняет штатное поведение Taiga. Для флажка импортируйте TuiCheckbox и ReactiveFormsModule и создайте поле remember = new FormControl(false).',
        ['region'],
    ),
};
