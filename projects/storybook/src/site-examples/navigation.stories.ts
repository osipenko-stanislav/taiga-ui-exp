import {type Meta, type StoryObj} from '@storybook/angular';

import {TuiSiteNavigationExample} from './navigation.component';
import template from '!./navigation.component.html?otus-source';
import styles from '!./navigation.component.less?otus-source';
import component from '!./navigation.component.ts?otus-source';
import {exampleSource} from './source';

const meta = {
    id: 'site-kit-navigation',
    title: 'Компоненты/Navigation/Меню сайта',
    component: TuiSiteNavigationExample,
    tags: ['autodocs'],
    parameters: exampleSource(component, template, styles),
} satisfies Meta<TuiSiteNavigationExample>;

export default meta;
type Story = StoryObj<TuiSiteNavigationExample>;

export const Desktop: Story = {name: 'Меню'};
export const Mobile: Story = {
    name: 'Меню на мобильном',
    globals: {viewport: {value: 'otus-mobile', isRotated: false}},
};
export const Dialog: Story = {name: 'Адаптивный диалог', args: {showHeader: false}};
export const MobileDialog: Story = {
    name: 'Диалог на мобильном',
    args: {showHeader: false},
    globals: Mobile.globals,
};
