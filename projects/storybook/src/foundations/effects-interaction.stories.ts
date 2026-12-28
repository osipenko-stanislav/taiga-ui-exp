import {catalogSurface, Press as press} from './surface-stories';
import {type Meta} from '@storybook/angular';
import {effectStory, type EffectArgs} from './effect-story';

export default {
    id: 'motion-catalog-interaction',
    title: 'Основы/Эффекты/Движение/Каталог/Interaction',
    tags: ['autodocs'],
} satisfies Meta<EffectArgs>;

export const Ripple = effectStory(
    'ripple',
    'Ripple',
    'button',
    'Расширяет круг от точки нажатия. С клавиатуры волна идёт из центра.',
    ['duration', 'delay', 'easing'],
);

export const Magnetic = effectStory(
    'magnetic',
    'Magnetic',
    'button',
    'Смещает внутреннюю поверхность вслед за указателем. При уходе указателя поверхность плавно возвращается на место.',
    ['duration', 'delay', 'easing', 'distance'],
);

export const Tilt = effectStory(
    'tilt',
    'Tilt',
    'button',
    'Наклоняет внутреннюю карточку по двум осям вслед за указателем.',
    ['duration', 'delay', 'easing', 'distance'],
);

export const Highlight = effectStory(
    'highlight',
    'Highlight',
    'choices',
    'Перемещает подсветку к пункту под указателем или в фокусе. Повторный запуск выбирает следующий пункт.',
    ['duration', 'delay', 'easing'],
);

export const Shine = effectStory(
    'shine',
    'Shine',
    'button',
    'Один раз проводит блик по поверхности.',
    ['duration', 'delay', 'easing'],
);

export const Flip = effectStory(
    'flip',
    'Flip',
    'button',
    'Поворачивает содержимое вокруг вертикальной оси.',
    ['duration', 'delay', 'easing'],
);

export const Liquid = effectStory(
    'liquid',
    'Liquid',
    'button',
    'Заполняет поверхность цветом с закруглённой границей.',
    ['duration', 'delay', 'easing'],
);

export const Particles = effectStory(
    'particles',
    'Particles',
    'button',
    'Рассыпает короткие лучи точек от места нажатия.',
    ['duration', 'delay', 'easing', 'distance'],
);

export const Press = catalogSurface(press);
