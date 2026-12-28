import {catalogSurface, Reveal as reveal, Text} from './surface-stories';
import {type Meta} from '@storybook/angular';
import {effectStory, type EffectArgs} from './effect-story';

export default {
    id: 'motion-catalog-text',
    title: 'Основы/Эффекты/Движение/Каталог/Text',
    tags: ['autodocs'],
} satisfies Meta<EffectArgs>;

export const Gradient = effectStory(
    'gradient',
    'Gradient',
    'text',
    'Проводит цветовой градиент по буквам.',
    ['duration', 'delay', 'easing'],
);

export const TextHighlight = effectStory(
    'text-highlight',
    'Highlight',
    'text',
    'Проводит цветной маркер под строкой.',
    ['duration', 'delay', 'easing'],
);

export const Morphing = effectStory(
    'morphing',
    'Morphing',
    'text',
    'Перемещает общие графемы при смене короткой подписи.',
    ['duration', 'delay', 'easing', 'stagger'],
);

export const Rolling = catalogSurface(Text);
export const Reveal = catalogSurface(reveal);

export const Rotating = effectStory(
    'rotating',
    'Rotating',
    'phrases',
    'Вертикально меняет одну фразу на другую.',
    ['duration', 'delay', 'easing'],
);

export const Shimmering = effectStory(
    'shimmering',
    'Shimmering',
    'text',
    'Проводит узкий светлый блик внутри глифов.',
    ['duration', 'delay', 'easing'],
);

export const SlidingText = effectStory(
    'sliding-text',
    'Sliding',
    'phrases',
    'Выводит предыдущую строку и вводит следующую по горизонтали.',
    ['duration', 'delay', 'easing', 'distance'],
);

export const Splitting = effectStory(
    'splitting',
    'Splitting',
    'text',
    'Собирает строку из графем, входящих с разных сторон.',
    ['duration', 'delay', 'easing', 'distance', 'stagger'],
);

export const Swapping = effectStory(
    'swapping',
    'Swapping',
    'text',
    'Меняет различающиеся графемы горизонтальным переходом.',
    ['duration', 'delay', 'easing', 'stagger'],
);

export const Typing = effectStory(
    'typing',
    'Typing',
    'text',
    'Последовательно открывает целые графемы, включая составные эмодзи.',
    ['duration', 'delay', 'stagger'],
);
