import {type Meta, type StoryObj} from '@storybook/angular';

import {TuiSiteCardExample} from './cards.component';
import template from '!./cards.component.html?otus-source';
import styles from '!./cards.component.less?otus-source';
import component from '!./cards.component.ts?otus-source';
import {exampleSource} from './source';

const meta = {
    id: 'layout-cards-otus-compositions',
    title: 'Компоненты/Cards/Составные карточки',
    component: TuiSiteCardExample,
    tags: ['autodocs'],
    parameters: {
        ...exampleSource(component, template, styles),
        controls: {disable: true},
        otus: {
            description:
                'Карточки мероприятия, курса и профиля. Для перехода используйте одну ссылку на всю карточку. Для записи размещайте кнопку в обычной карточке. Скопируйте пример и передайте данные и обработчики из приложения.',
            related: [
                {title: 'Cards', href: './?path=/docs/layout-cards-large--docs'},
                {title: 'Button', href: './?path=/docs/components-button--docs'},
            ],
        },
    },
} satisfies Meta<TuiSiteCardExample>;

export default meta;
type Story = StoryObj<TuiSiteCardExample>;
export const Event: Story = {name: 'Мероприятие со ссылкой'};
export const EventSummary: Story = {
    name: 'Мероприятие без изображения',
    args: {variant: 'event-summary'},
};
export const Actions: Story = {
    name: 'Мероприятие с действиями',
    args: {variant: 'actions'},
};
export const Course: Story = {name: 'Курс', args: {variant: 'course'}};
export const Profile: Story = {name: 'Профиль', args: {variant: 'profile'}};
export const ProfileWide: Story = {
    name: 'Широкий профиль',
    args: {variant: 'profile', profileSize: 'wide'},
};
export const ProfileTitle: Story = {
    name: 'Профиль с именем',
    args: {variant: 'profile', profileTitleOnly: true},
};
export const EventTitle: Story = {
    name: 'Мероприятие с заголовком',
    args: {variant: 'event-title'},
};
export const Basic: Story = {name: 'Базовая карточка', args: {variant: 'basic'}};
export const Bordered: Story = {
    name: 'Карточка с рамкой',
    args: {variant: 'basic', appearance: 'border'},
};
export const Separated: Story = {
    name: 'Карточка с разделителем',
    args: {variant: 'basic', appearance: 'line'},
};
export const Benefit: Story = {name: 'Преимущество', args: {variant: 'benefit'}};
export const Roadmap: Story = {name: 'Шаг с действием', args: {variant: 'roadmap'}};
export const Stretch: Story = {
    name: 'Программа с руководителем',
    args: {variant: 'stretch'},
};
