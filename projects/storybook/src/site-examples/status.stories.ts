import {type Meta, type StoryObj} from '@storybook/angular';

import {exampleSource} from './source';
import {TuiApplicationStatusExample} from './status.component';
import template from '!./status.component.html?otus-source';
import styles from '!./status.component.less?otus-source';
import component from '!./status.component.ts?otus-source';

const meta = {
    id: 'layout-blockstatus-application',
    title: 'Компоненты/BlockStatus/Статус заявки',
    component: TuiApplicationStatusExample,
    tags: ['autodocs'],
    parameters: {
        ...exampleSource(component, template, styles),
        controls: {disable: true},
        otus: {
            description:
                'Статус заявки с датой, изображением и действиями. Передавайте статус из приложения. Для раскрываемого этапа используйте Accordion с отдельными действиями внутри панели. Действия в примере меняют локальное состояние.',
            related: [
                {title: 'BlockStatus', href: './?path=/docs/layout-blockstatus--docs'},
                {title: 'Accordion', href: './?path=/docs/components-accordion--docs'},
            ],
        },
    },
} satisfies Meta<TuiApplicationStatusExample>;

export default meta;
type Story = StoryObj<TuiApplicationStatusExample>;
export const TwoActions: Story = {name: 'Основное и вторичное действия'};
export const OneAction: Story = {name: 'Одно действие', args: {variant: 'one'}};
export const NoActions: Story = {name: 'Без действий', args: {variant: 'none'}};
export const Details: Story = {name: 'Раскрываемый статус', args: {variant: 'details'}};
export const Step: Story = {
    name: 'Этап с вложенными действиями',
    args: {variant: 'step'},
};
