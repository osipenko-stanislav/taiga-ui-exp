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
    'Притягивает кнопку к указателю в радиусе 120 px. В центре и на границе поля притяжение сходит к нулю. При заданной длительности переход следует за указателем внутри кнопки.',
    ['duration', 'delay', 'easing', 'distance'],
);

export const Tilt = effectStory(
    'tilt',
    'Tilt',
    'surface',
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
    'faces',
    'При наведении или фокусе кнопка поворачивается вокруг горизонтальной оси и показывает обратную сторону. Уведите указатель во время поворота, чтобы увидеть возврат.',
    ['duration', 'delay', 'easing'],
);

export const Liquid = effectStory(
    'liquid',
    'Liquid',
    'button',
    'Проводит линию вдоль нижнего края и поднимает заливку до верха кнопки.',
    ['duration', 'delay', 'easing'],
);

export const Particles = effectStory(
    'particles',
    'Particles',
    'burst',
    'Шесть частиц разлетаются от точки нажатия, увеличиваются и исчезают.',
    ['duration', 'delay', 'easing', 'distance', 'stagger'],
);

export const Press = catalogSurface(press);
