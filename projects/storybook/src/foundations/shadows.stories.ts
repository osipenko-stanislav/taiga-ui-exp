import {type Meta, type StoryObj} from '@storybook/angular';

import {TuiFoundationsStory} from './foundations.component';

const meta = {
    id: 'foundations-shadows',
    title: 'Основы/Эффекты/Токены теней',
    tags: ['autodocs'],
    component: TuiFoundationsStory,
    args: {section: 'shadows'},
    parameters: {controls: {disable: true}},
} satisfies Meta<TuiFoundationsStory>;

export default meta;

export const Tokens: StoryObj<TuiFoundationsStory> = {name: 'Shadow tokens'};
