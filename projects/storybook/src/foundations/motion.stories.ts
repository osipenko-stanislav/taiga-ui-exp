import {type Meta, moduleMetadata, type StoryObj} from '@storybook/angular';

import {TuiFoundationsStory} from './foundations.component';
import {TuiMotionShowcase} from './motion-showcase.component';

const meta = {
    id: 'foundations-motion',
    title: 'Основы/Эффекты/Движение/Motion Overview',
    tags: ['autodocs'],
    component: TuiFoundationsStory,
    args: {section: 'motion'},
    parameters: {controls: {disable: true}},
} satisfies Meta<TuiFoundationsStory>;

export default meta;

export const Tokens: StoryObj<TuiFoundationsStory> = {name: 'Motion Tokens'};

export const Components: StoryObj<TuiFoundationsStory> = {
    name: 'Motion Levels',
    decorators: [moduleMetadata({imports: [TuiMotionShowcase]})],
    render: () => ({template: '<tui-motion-showcase />'}),
    parameters: {controls: {disable: true}},
};
