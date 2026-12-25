import {type Meta, type StoryObj} from '@storybook/angular';

import {TuiSiteSectionAccordionExample} from './section-accordion.component';
import template from '!./section-accordion.component.html?otus-source';
import styles from '!./section-accordion.component.less?otus-source';
import component from '!./section-accordion.component.ts?otus-source';
import {exampleSource} from './source';

const meta = {
    id: 'site-kit-section-accordion',
    title: 'Компоненты/Accordion/Раздел с номером',
    component: TuiSiteSectionAccordionExample,
    tags: ['autodocs'],
    parameters: exampleSource(component, template, styles),
} satisfies Meta<TuiSiteSectionAccordionExample>;

export default meta;
type Story = StoryObj<TuiSiteSectionAccordionExample>;
export const Medium: Story = {name: 'Средний'};
export const Small: Story = {name: 'Компактный', args: {size: 's'}};
export const Large: Story = {name: 'Крупный', args: {size: 'l'}};
export const Collapsed: Story = {name: 'Свёрнутый', args: {expanded: false}};
export const Loading: Story = {name: 'Загрузка', args: {loading: true}};
