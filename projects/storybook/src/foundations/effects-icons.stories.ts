import {type Meta} from '@storybook/angular';
import {effectStory, type EffectArgs} from './effect-story';

export default {
    id: 'motion-catalog-icons',
    title: 'Основы/Эффекты/Движение/Каталог/Icons',
    tags: ['autodocs'],
} satisfies Meta<EffectArgs>;

export const IconTransition = effectStory(
    'icon-transition',
    'Icon Transition',
    'icons',
    'Проявляет новый значок с поворотом при смене состояния.',
    ['duration', 'delay', 'easing'],
);

export const IconAnimation = effectStory(
    'icon-animation',
    'Icon Animation',
    'icons',
    'При наведении или фокусе колокольчик покачивается в обе стороны. Амплитуда задаёт угол поворота в градусах.',
    ['duration', 'delay', 'easing', 'distance'],
);

export const CopyFeedback = effectStory(
    'copy-feedback',
    'Copy Feedback',
    'icons',
    'Проявляет подтверждение после успешного копирования приложением.',
    ['duration', 'delay', 'easing'],
);

export const ToggleTransition = effectStory(
    'toggle-transition',
    'Toggle Transition',
    'icons',
    'Контур сердца сменяется залитым, как в Taiga Like. При включении значок увеличивается и возвращается к исходному размеру. При выключении он сначала сжимается.',
    ['duration', 'delay', 'easing'],
);
