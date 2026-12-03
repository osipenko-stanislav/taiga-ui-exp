import {type Meta, type StoryObj} from '@storybook/angular';

import {TuiFoundationsStory} from './foundations.component';

const meta = {
    id: 'foundations-dimensions',
    title: 'Основы/Размеры/Размеры и радиусы',
    tags: ['autodocs'],
    component: TuiFoundationsStory,
    args: {section: 'dimensions'},
    parameters: {controls: {disable: true}},
} satisfies Meta<TuiFoundationsStory>;

export default meta;

export const Tokens: StoryObj<TuiFoundationsStory> = {name: 'Sizes and radii'};
