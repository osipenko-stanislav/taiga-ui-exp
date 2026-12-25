import {type Meta, type StoryObj} from '@storybook/angular';

import {TuiPromoExample} from './promo.component';
import template from '!./promo.component.html?otus-source';
import styles from '!./promo.component.less?otus-source';
import component from '!./promo.component.ts?otus-source';
import {exampleSource} from './source';

const meta = {
    id: 'layout-cards-promo',
    title: 'Компоненты/Cards/Промобаннеры',
    component: TuiPromoExample,
    tags: ['autodocs'],
    parameters: {
        ...exampleSource(component, template, styles),
        controls: {disable: true},
        otus: {
            description:
                'Промокомпозиции для сайта. Действия перехода оформлены ссылками с внешним видом кнопок. Bento на узком экране прокручивается внутри секции. Карусель использует TuiCarousel. Скопируйте исходный пример и замените ссылки, тексты и изображения на свои.',
            related: [
                {title: 'Carousel', href: './?path=/docs/components-carousel--docs'},
                {title: 'Surface', href: './?path=/docs/components-surface--docs'},
            ],
            groups: [
                {
                    title: 'Композиции',
                    names: [
                        'Баннер Univer с пагинацией',
                        'Одиночный баннер',
                        'Баннер с фоновым изображением',
                        'Компактная полоса',
                        'Карусель баннеров',
                        'Bento',
                    ],
                },
                {title: 'Состояния', names: ['Загрузка карусели']},
            ],
        },
    },
} satisfies Meta<TuiPromoExample>;
export default meta;
type Story = StoryObj<TuiPromoExample>;
export const Double: Story = {name: 'Два действия'};
export const FigmaBanner: Story = {
    name: 'Баннер Univer с пагинацией',
    args: {variant: 'figma'},
};
export const Single: Story = {name: 'Одиночный баннер', args: {variant: 'single'}};
export const Block: Story = {
    name: 'Баннер с фоновым изображением',
    args: {variant: 'block'},
};
export const Stretch: Story = {name: 'Компактная полоса', args: {variant: 'stretch'}};
export const Carousel: Story = {name: 'Карусель баннеров', args: {variant: 'carousel'}};
export const Bento: Story = {name: 'Bento', args: {variant: 'bento'}};
export const Loading: Story = {name: 'Загрузка карусели', args: {variant: 'loading'}};
export const StretchWithoutAction: Story = {
    name: 'Компактная полоса без действия',
    args: {variant: 'stretch', withAction: false},
};
