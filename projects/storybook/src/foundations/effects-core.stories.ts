import {type Meta} from '@storybook/angular';
import {effectStory, type EffectArgs} from './effect-story';

export default {
    id: 'motion-catalog-core',
    title: 'Основы/Эффекты/Движение/Каталог/Core',
    tags: ['autodocs'],
} satisfies Meta<EffectArgs>;

export const Spring = effectStory(
    'spring',
    'Spring',
    'surface',
    'Потяните карточку и отпустите. Пружина вернёт её на место. При повторе карточка сжимается на месте и восстанавливает размер.',
    ['stiffness', 'damping', 'mass', 'distance', 'delay'],
);

export const Fade = effectStory('fade', 'Fade', 'surface', 'Плавно проявляет элемент.', [
    'duration',
    'delay',
    'easing',
]);

export const Scale = effectStory(
    'scale',
    'Scale',
    'surface',
    'Возвращает элемент к полному размеру относительно выбранной точки.',
    ['duration', 'delay', 'easing', 'scale', 'origin'],
);

export const Slide = effectStory(
    'slide',
    'Slide',
    'surface',
    'Сдвигает элемент к его исходной позиции по выбранной оси.',
    ['duration', 'delay', 'easing', 'distance', 'direction'],
);

export const Blur = effectStory(
    'blur',
    'Blur',
    'surface',
    'Постепенно переводит поверхность в фокус.',
    ['duration', 'delay', 'easing', 'distance'],
);

export const Stagger = effectStory(
    'stagger',
    'Stagger',
    'list',
    'Запускает появление дочерних элементов с интервалом.',
    ['duration', 'delay', 'easing', 'distance', 'direction', 'stagger'],
);

export const AutoHeight = effectStory(
    'auto-height',
    'Auto Height',
    'height',
    'Подстраивает высоту контейнера при изменении содержания.',
    ['duration', 'delay', 'easing'],
);

export const LayoutTransition = effectStory(
    'layout-transition',
    'Layout Transition',
    'list',
    'Анимирует перестановку существующих элементов с сохранением их DOM-узлов.',
    ['duration', 'delay', 'easing'],
);
