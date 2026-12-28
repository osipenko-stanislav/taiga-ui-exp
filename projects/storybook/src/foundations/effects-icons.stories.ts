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
    'Привлекает внимание к значку коротким покачиванием.',
    ['duration', 'delay', 'easing'],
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
    'Поворачивает пиктограмму при переключении кнопки.',
    ['duration', 'delay', 'easing'],
);
