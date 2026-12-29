import {catalogSurface, Reveal as reveal, Text} from './surface-stories';
import {type Meta, type StoryObj} from '@storybook/angular';
import {effectStory, type EffectArgs} from './effect-story';

export default {
    id: 'motion-catalog-text',
    title: 'Основы/Эффекты/Движение/Каталог/Text',
    tags: ['autodocs'],
} satisfies Meta<EffectArgs>;

// Превью показывают параметры референса Animate UI по умолчанию.
function reference<T extends StoryObj<EffectArgs>>(story: T): T {
    return 'reference' in story.args!
        ? {...story, args: {...story.args, reference: true}}
        : story;
}

export const Gradient = reference(
    effectStory('gradient', 'Gradient', 'text', 'Проводит цветовой градиент по буквам.', [
        'duration',
        'delay',
        'easing',
    ]),
);

export const TextHighlight = reference(
    effectStory(
        'text-highlight',
        'Highlight',
        'text',
        'Подсвечивает строку цветным фоном слева направо.',
        ['duration', 'delay', 'easing'],
    ),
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

export const Rotating = reference(
    effectStory(
        'rotating',
        'Rotating',
        'phrases',
        'Старая строка уходит вверх, а новая начинает вход снизу до завершения выхода. Длительность охватывает обе фазы.',
        ['duration', 'delay', 'easing', 'distance'],
    ),
);

export const Shimmering = reference(
    effectStory(
        'shimmering',
        'Shimmering',
        'text',
        'Проводит узкий светлый блик внутри глифов.',
        ['duration', 'delay', 'easing'],
    ),
);

export const SlidingText = reference(
    effectStory(
        'sliding-text',
        'Sliding',
        'phrases',
        'Прокручивает две строки внутри маски. Амплитуда задаёт зазор между строками.',
        ['duration', 'delay', 'easing', 'distance'],
    ),
);

export const Splitting = reference(
    effectStory(
        'splitting',
        'Splitting',
        'text',
        'Собирает строку из графем, последовательно входящих справа.',
        ['duration', 'delay', 'easing', 'distance', 'stagger'],
    ),
);

export const Swapping = reference(
    effectStory(
        'swapping',
        'Swapping',
        'text',
        'Заменяет изменившиеся графемы вертикальным сдвигом и мягко переводит новые буквы в фокус.',
        ['duration', 'delay', 'easing', 'stagger'],
    ),
);

export const Typing = reference(
    effectStory(
        'typing',
        'Typing',
        'text',
        'Последовательно открывает целые графемы, включая составные эмодзи.',
        ['duration', 'delay', 'stagger'],
    ),
);
