import {type Meta, type StoryObj} from '@storybook/angular';

import {TuiSiteRegistration} from './registration.component';
import template from '!./registration.component.html?otus-source';
import styles from '!./registration.component.less?otus-source';
import component from '!./registration.component.ts?otus-source';
import {exampleSource} from './source';

const meta = {
    id: 'univer-site-registration',
    title: 'Паттерны/Секции сайта/Регистрация',
    component: TuiSiteRegistration,
    tags: ['autodocs'],
    parameters: {
        ...exampleSource(component, template, styles),
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/yJH0kLE9Wh0OCD1LRaa9I0/?node-id=1-4142',
        },
    },
} satisfies Meta<TuiSiteRegistration>;

export default meta;
type Story = StoryObj<TuiSiteRegistration>;
export const Page: Story = {name: 'На странице'};
export const Dialog: Story = {name: 'В диалоге', args: {inDialog: true}};
