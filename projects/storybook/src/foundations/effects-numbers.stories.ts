import {type Meta} from '@storybook/angular';
import {effectStory, type EffectArgs} from './effect-story';

export default {
    id: 'motion-catalog-numbers',
    title: 'Основы/Эффекты/Движение/Каталог/Numbers',
    tags: ['autodocs'],
} satisfies Meta<EffectArgs>;

export const Counting = effectStory(
    'counting',
    'Counting',
    'numbers',
    'Показывает промежуточные целые числа между двумя значениями. Используйте целую десятичную запись без разделителей групп.',
    ['duration', 'delay', 'easing'],
);

export const ScrollingNumber = effectStory(
    'scrolling-number',
    'Scrolling',
    'numbers',
    'Прокручивает полный оборот барабана для каждой цифры.',
    ['duration', 'delay', 'easing', 'stagger'],
);

export const SlidingNumber = effectStory(
    'sliding-number',
    'Sliding',
    'numbers',
    'Прокручивает только изменившиеся разряды числа.',
    ['duration', 'delay', 'easing', 'stagger'],
);
