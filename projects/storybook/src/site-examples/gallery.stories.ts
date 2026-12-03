import {type Meta, type StoryObj} from '@storybook/angular';
import {TuiGallerySlider, type TuiGallerySliderItem} from '@taiga-ui/kit';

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
] as const satisfies readonly TuiGallerySliderItem[];
const videos = [
    {file: '1_modern_campus', title: 'Современный кампус'},
    {file: '3_affiliate_zones', title: 'Партнёрские зоны'},
    {file: '4_coworking_24_7', title: 'Коворкинг 24/7'},
    {file: '5_gym', title: 'Тренажёрный зал'},
].map(
    ({file, title}) =>
        ({
            type: 'video',
            src: campus + '/' + file + '.mp4',
            poster: campus + '/' + file + '.jpeg',
            title,
        }) as const,
);
const meta = {
    id: 'components-carousel-media-gallery',
    title: 'Компоненты/Carousel/Медиагалерея',
    component: TuiGallerySlider,
    tags: ['autodocs'],
    args: {
        items: [videos[0]!, images[0], videos[1]!, images[1]],
        autoplay: true,
        label: 'Галерея кампуса',
        index: 0,
    },
    argTypes: {
        autoplay: {
            description:
                'Воспроизводит активное видео без звука и переключает слайд после окончания.',
        },
        items: {
            description:
                'Массив TuiGallerySliderItem. Для фото передайте alt. Для видео доступны poster, captions (WebVTT) и captionsLanguage.',
        },
        index: {
            description: 'Индекс с нуля. Поддерживает [(index)] и событие indexChange.',
        },
        label: {description: 'Доступное название области галереи.'},
    },
    parameters: {
        layout: 'fullscreen',
        otus: {
            description:
                'Добавьте TuiGallerySlider в imports Angular-компонента и передайте items и label. Подписи переключают слайды. Клавиши ←, →, Home и End работают на подписях. На узком экране видны соседние слайды. По умолчанию видео запускается пользователем и приостанавливается при смене слайда.',
            related: [
                {title: 'Carousel', href: './?path=/docs/components-carousel--docs'},
                {title: 'Preview', href: './?path=/docs/components-modals-preview--docs'},
            ],
        },
    },
} satisfies Meta<TuiGallerySlider>;
export default meta;
type Story = StoryObj<TuiGallerySlider>;
export const Mixed: Story = {name: 'Фото и видео'};
export const Photos: Story = {name: 'Фотографии', args: {items: images, autoplay: false}};
export const Videos: Story = {
    name: 'Видео',
    args: {autoplay: true, items: videos},
};
export const Empty: Story = {name: 'Без материалов', args: {items: []}};
export const Invalid: Story = {
    name: 'Ошибка загрузки',
    args: {
        items: [
            {
                type: 'image',
                src: 'assets/images/unavailable.jpg',
                title: 'Фотография',
                alt: 'Кампус',
            },
        ],
    },
};
