import {type Meta, type StoryObj} from '@storybook/angular';

import {TuiOtusTabsStory} from './otus-tabs.component';
import {exampleSource} from '../site-examples/source';
import template from '!./otus-tabs.component.html?otus-source';
import styles from '!./otus-tabs.component.less?otus-source';
import component from '!./otus-tabs.component.ts?otus-source';

const meta = {
    id: 'navigation-tabs-otus-experimental',
    title: 'Эксперименты/Вкладки/OTUS',
    component: TuiOtusTabsStory,
    tags: ['autodocs'],
    args: {size: 'l', appearance: 'accent'},
    argTypes: {
        appearance: {control: 'select', options: ['primary', 'accent']},
        size: {control: 'select', options: ['m', 'l']},
    },
    parameters: {
        ...exampleSource(component, template, styles),
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/yJH0kLE9Wh0OCD1LRaa9I0/?node-id=1935-5320',
        },
    },
} satisfies Meta<TuiOtusTabsStory>;

export default meta;

export const Playground: StoryObj<TuiOtusTabsStory> = {name: 'Табы и состояния'};
