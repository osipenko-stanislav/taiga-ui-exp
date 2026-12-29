import {moduleMetadata, type StoryObj} from '@storybook/angular';
import {
    type OtusMotionEffect,
    type OtusMotionOptions,
    type OtusMotionSetting,
} from '@otus-ui/core';

import {motionReference} from './motion-references';
import {EffectExample, effectCode} from './effect-example.component';
import {type samples} from './effect-examples';

export type EffectArgs = {
    -readonly [K in keyof OtusMotionOptions]: OtusMotionOptions[K];
} & {level: OtusMotionSetting | ''; experimental: boolean; reference: boolean};
type Parameter = keyof OtusMotionOptions;

const defaults = {
    duration: 650,
    delay: 0,
    easing: 'ease-in-out',
    distance: 24,
    scale: 1.25,
    origin: 'center',
    direction: 'inline',
    stiffness: 120,
    damping: 13,
    mass: 1,
    stagger: 40,
} satisfies Required<OtusMotionOptions>;

const controls = {
    duration: ['Длительность, мс', 0, 2400],
    delay: ['Задержка, мс', 0, 1000],
    distance: ['Амплитуда', 0, 150],
    scale: ['Масштаб', 1, 2, 0.05],
    stiffness: ['Жёсткость', 10, 600],
    damping: ['Затухание', 1, 80],
    mass: ['Масса', 0.1, 5, 0.1],
    stagger: ['Интервал, мс', 0, 150],
} as const;

export function effectStory(
    effect: OtusMotionEffect,
    name: string,
    sample: keyof typeof samples,
    purpose: string,
    parameters: Parameter[],
): StoryObj<EffectArgs> {
    const argTypes: StoryObj<EffectArgs>['argTypes'] = {
        level: {
            name: 'Уровень',
            control: {type: 'select', labels: {'': 'Наследовать'}},
            options: ['', 'minimal', 'medium', 'expressive', 'none'],
        },
    };
    const reference = motionReference(effect);
    if (reference.options)
        argTypes.reference = {
            name: 'Параметры референса',
            control: 'boolean',
            if: {arg: 'experimental', truthy: false},
        };
    if (parameters.length)
        argTypes.experimental = {name: 'Свои параметры', control: 'boolean'};
    for (const key of parameters) {
        const condition = {arg: 'experimental', truthy: true};
        if (key === 'origin' || key === 'direction' || key === 'easing') {
            const choices = {
                origin: ['center', 'top left', 'bottom right'],
                direction: ['inline', 'block'],
                easing: ['ease-out', 'ease-in-out', 'linear'],
            };
            argTypes[key] = {
                name: {origin: 'Центр трансформации', direction: 'Ось', easing: 'Кривая'}[
                    key
                ],
                if: condition,
                control: 'select',
                options: choices[key],
            };
        } else {
            const [label, min, max, step = 1] = controls[key];
            argTypes[key] = {
                name: label,
                if: condition,
                control: {type: 'range', min, max, step},
            };
        }
    }
    return {
        name,
        decorators: [moduleMetadata({imports: [EffectExample]})],
        args: {
            level: '',
            ...(reference.options ? {reference: false} : {}),
            ...(parameters.length ? {experimental: false} : {}),
            ...Object.fromEntries(parameters.map((key) => [key, defaults[key]])),
        },
        argTypes,
        render: (args) => ({
            props: {
                ...args,
                effect,
                sample,
                name,
                purpose,
                options: args.experimental
                    ? Object.fromEntries(parameters.map((key) => [key, args[key]]))
                    : args.reference
                      ? (reference.options ?? {})
                      : {},
            },
            template:
                '<otus-effect-example [effect]="effect" [sample]="sample" [heading]="name" [purpose]="purpose" [options]="options" [level]="level" [experimental]="experimental" [referenceMode]="reference && !experimental" />',
        }),
        parameters: {
            docs: {
                source: {language: 'html', code: effectCode(effect, sample, {}, '')},
                description: {story: purpose},
            },
        },
    };
}
