import {type Meta, type StoryObj} from '@storybook/angular';

import {GalleryStory, type GalleryItem} from './gallery.component';

const assets = 'https://static.centraluniversity.ru/app/site/assets/features';
const campus = assets + '/main/our-campus';
const dormitory = assets + '/dormitory/cosmos';
const images = [
    {
        type: 'image',
        src: dormitory + '/4.jpg',
        title: 'Лаунж-зона',
        alt: 'Интерьер лаунж-зоны',
    },
    {
        type: 'image',
        src: dormitory + '/5.jpg',
        title: 'Общая кухня',
        alt: 'Интерьер общей кухни',
    },
] as const satisfies readonly GalleryItem[];
const videos = [
    {file: '1_modern_campus', title: 'Современный кампус'},
    {file: '3_affiliate_zones', title: 'Партнёрские зоны'},
    {file: '4_coworking_24_7', title: 'Коворкинг 24/7'},
    {file: '5_gym', title: 'Тренажёрный зал'},
].map(({file, title}) => ({
    type: 'video' as const,
    src: campus + '/' + file + '.mp4',
    poster: campus + '/' + file + '.jpeg',
    title,
}));

const meta = {
    id: 'components-carousel-media-gallery',
    title: 'Компоненты/Carousel/Медиагалерея',
    component: GalleryStory,
    tags: ['autodocs'],
    args: {
        items: [videos[0]!, images[0], videos[1]!, images[1]],
        autoplay: true,
        label: 'Галерея кампуса',
        index: 0,
    },
    argTypes: {
        autoplay: {control: 'boolean'},
        items: {control: false},
        index: {control: {type: 'number', min: 0, step: 1}},
        label: {control: 'text'},
    },
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Адаптивная галерея изображений и видео с клавиатурной навигацией.',
            },
        },
    },
} satisfies Meta<GalleryStory>;

export default meta;
type Story = StoryObj<GalleryStory>;
export const Mixed: Story = {name: 'Фото и видео'};
export const Photos: Story = {name: 'Фотографии', args: {items: images, autoplay: false}};
export const Videos: Story = {name: 'Видео', args: {autoplay: true, items: videos}};
export const Empty: Story = {name: 'Без материалов', args: {items: []}};
