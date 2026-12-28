import {type Meta} from '@storybook/angular';
import {effectStory, type EffectArgs} from './effect-story';

export default {
    id: 'motion-catalog-reveal',
    title: 'Основы/Эффекты/Движение/Каталог/Reveal',
    tags: ['autodocs'],
} satisfies Meta<EffectArgs>;

export const FadeReveal = effectStory(
    'fade-reveal',
    'Fade Reveal',
    'surface',
    'Проявляет элемент при попадании в видимую область.',
    ['duration', 'delay', 'easing'],
);

export const SlideReveal = effectStory(
    'slide-reveal',
    'Slide Reveal',
    'surface',
    'При появлении в области просмотра сочетает смещение и проявление.',
    ['duration', 'delay', 'easing', 'distance', 'direction'],
);

export const ScrollFade = effectStory(
    'scroll-fade',
    'Scroll Fade',
    'scroll',
    'Смягчает границу прокручиваемого списка со стороны скрытого содержимого.',
    ['distance'],
);

export const ZoomReveal = effectStory(
    'zoom-reveal',
    'Zoom Reveal',
    'surface',
    'Увеличивает элемент до обычного размера, когда он попадает в область просмотра.',
    ['duration', 'delay', 'easing', 'scale', 'origin'],
);

export const ImageZoom = effectStory(
    'image-zoom',
    'Image Zoom',
    'image',
    'Увеличивает изображение вокруг положения указателя в рамке.',
    ['duration', 'delay', 'easing', 'scale'],
);
