import {type Meta, type StoryObj} from '@storybook/angular';

import {exampleSource} from './source';
import {TuiUniverSections} from './univer-sections.component';
import template from '!./univer-sections.component.html?otus-source';
import styles from '!./univer-sections.component.less?otus-source';
import component from '!./univer-sections.component.ts?otus-source';

const meta = {
    id: 'univer-site-sections',
    title: 'Паттерны/Секции сайта/Univer',
    component: TuiUniverSections,
    tags: ['autodocs'],
    parameters: exampleSource(component, template, styles),
} satisfies Meta<TuiUniverSections>;

export default meta;
type Story = StoryObj<TuiUniverSections>;

function section(
    name: string,
    variant: NonNullable<Story['args']>['section'],
    node: string,
): Story {
    return {
        name,
        args: {section: variant},
        parameters: {
            design: {
                type: 'figma',
                url:
                    'https://www.figma.com/design/yJH0kLE9Wh0OCD1LRaa9I0/?node-id=' +
                    node,
            },
        },
    };
}

export const Hero = section('Первый экран', 'hero', '2307-4996');
export const HeroMedia = section('Первый экран с медиа', 'hero-media', '2307-5534');
export const HeroBackground = section(
    'Первый экран с фоном',
    'hero-background',
    '2307-5624',
);
export const Heading = section('Заголовок секции', 'heading', '2524-5129');
export const News = section('Новости', 'news', '2531-5108');
export const Team = section('Команда', 'team', '2531-8287');
export const Roadmap = section('Дорожная карта', 'roadmap', '3556-11461');
export const ContentGrid = section('Сетка контента', 'grid', '2615-3133');
export const ContentSplit = section('Контент в двух колонках', 'split', '2608-8767');
export const ContentBeam = section('Контент с вертикальным списком', 'beam', '2665-5906');
export const ContentStairs = section(
    'Направления и преподаватели',
    'stairs',
    '2665-6658',
);
export const Gallery = section('Галерея с сеткой', 'gallery', '4016-6482');
export const GalleryAlternate: Story = {
    ...section('Альтернативная сетка галереи', 'gallery', '1391-4823'),
    args: {section: 'gallery', alternateGallery: true},
};
export const Partners = section('Партнёры', 'partners', '2605-4799');
export const Faq = section('Частые вопросы', 'faq', '2608-2217');
export const FaqExpanded: Story = {
    ...section('Частые вопросы с ответами', 'faq', '2608-2218'),
    args: {section: 'faq', openQuestions: true},
};
export const Map = section('Кампусы на карте', 'map', '3556-8447');
export const Contact = section('Контакты', 'contact', '2815-7579');
export const Footer = section('Подвал сайта', 'footer', '537-3798');
