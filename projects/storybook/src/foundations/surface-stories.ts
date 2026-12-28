import {type Meta, type StoryObj, moduleMetadata} from '@storybook/angular';
import {PrimitiveExample, primitiveCode} from './motion-primitives.component';

export const surfaceMeta = {
    component: PrimitiveExample,
    argTypes: {
        level: {
            name: 'Настройка Motion',
            options: ['', 'minimal', 'medium', 'expressive', 'none'],
            control: {type: 'select', labels: {'': 'Наследовать'}},
        },
        experimental: {table: {disable: true}},
        effect: {table: {disable: true}},
        showCode: {table: {disable: true}},
    },
    render: (args, context) => ({
        props: {...args, showCode: context.viewMode === 'story'},
    }),
} satisfies Meta<PrimitiveExample>;

export const Press: StoryObj<PrimitiveExample> = {
    name: 'Press · Background Shift',
    args: {level: 'medium', effect: 'press', amount: 2},
    argTypes: {
        duration: {name: 'Длительность фона, мс', control: {type: 'number', min: 0}},
        easing: {
            name: 'Кривая',
            options: ['ease-out', 'linear', 'ease-in-out'],
            control: 'select',
            if: {arg: 'duration', exists: true},
        },
        amount: {name: 'Отступ, px', control: {type: 'range', min: 0, max: 6, step: 1}},
    },
    parameters: {
        docs: {
            source: {code: primitiveCode('press', 'medium', 2), language: 'html'},
            description: {
                story: 'В Medium и Expressive края фона смещаются внутрь. Текст и область нажатия остаются на месте. На сенсорном экране удерживайте кнопку. Когда палец отпущен или браузер начинает прокрутку, фон возвращается на место. В Minimal меняется только оформление.',
            },
        },
    },
};

export const Text: StoryObj<PrimitiveExample> = {
    name: 'Text Roll и Stagger',
    args: {level: 'expressive', effect: 'text', amount: 12},
    argTypes: {
        rollDistance: {
            name: 'Расстояние ролла, %',
            control: {type: 'number', min: 0, max: 200},
        },
        limit: {name: 'Предел задержки, мс', control: {type: 'number', min: 0}},
        duration: {name: 'Длительность ролла, мс', control: {type: 'number', min: 0}},
        easing: {
            name: 'Кривая',
            options: ['ease-out', 'linear', 'ease-in-out'],
            control: 'select',
            if: {arg: 'duration', exists: true},
        },
        amount: {
            name: 'Шаг задержки, мс',
            control: {type: 'range', min: 0, max: 40, step: 1},
        },
    },
    parameters: {
        docs: {
            source: {code: primitiveCode('text', 'expressive', 12), language: 'html'},
            description: {
                story: 'В Expressive буквы по очереди прокручиваются вверх. При нулевом шаге все буквы движутся одновременно. В Minimal и Medium текст неподвижен.',
            },
        },
    },
};

export const Reveal: StoryObj<PrimitiveExample> = {
    ...Text,
    name: 'Text Reveal',
    args: {...Text.args, effect: 'text-reveal'},
    parameters: {
        docs: {
            source: {code: primitiveCode('text-reveal', 'expressive', 12)},
            description: {
                story: 'В Expressive входящая копия подписи появляется по графемам. В покое и при отключении эффектов видна исходная подпись.',
            },
        },
    },
};

export function catalogSurface(
    story: StoryObj<PrimitiveExample>,
): StoryObj<PrimitiveExample> {
    return {
        ...story,
        args: {
            ...story.args,
            level: '',
            experimental: false,
            duration: 450,
            easing: 'ease-out',
        },
        parameters: {
            docs: {
                ...story.parameters?.docs,
                source: {
                    code: primitiveCode(story.args?.effect ?? 'press', '', undefined),
                    language: 'html',
                },
            },
        },
        argTypes: {
            ...surfaceMeta.argTypes,
            ...Object.fromEntries(
                Object.entries(story.argTypes ?? {}).map(([key, value]) => [
                    key,
                    {...value, if: {arg: 'experimental', truthy: true}},
                ]),
            ),
            experimental: {name: 'Свои параметры', control: 'boolean'},
        },
        decorators: [moduleMetadata({imports: [PrimitiveExample]})],
        render: (args) => ({
            props: {
                ...args,
                amount: args.experimental ? args.amount : undefined,
                rollDistance: args.experimental ? args.rollDistance : undefined,
                duration: args.experimental ? args.duration : undefined,
                limit: args.experimental ? args.limit : undefined,
                easing: args.easing ?? 'ease-out',
            },
            template:
                '<otus-primitive-example [experimental]="experimental" [level]="level" [effect]="effect" [amount]="amount" [duration]="duration" [easing]="easing" [rollDistance]="rollDistance" [limit]="limit" [showCode]="true" />',
        }),
    };
}
