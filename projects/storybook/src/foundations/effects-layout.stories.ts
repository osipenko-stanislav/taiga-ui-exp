import {type Meta} from '@storybook/angular';
import {effectStory, type EffectArgs} from './effect-story';

export default {
    id: 'motion-catalog-layout',
    title: 'Основы/Эффекты/Движение/Каталог/Layout',
    tags: ['autodocs'],
} satisfies Meta<EffectArgs>;

export const MotionGrid = effectStory(
    'motion-grid',
    'Motion Grid',
    'grid',
    'В индикаторе синхронизации волна идёт от центра сетки к краям.',
    ['duration', 'delay', 'easing', 'stagger'],
);

export const PageTransition = effectStory(
    'page-transition',
    'Page Transition',
    'page',
    'Раскрывает новую страницу движением границы между двумя слоями. При быстром возврате граница меняет направление с текущей позиции.',
    ['duration', 'delay', 'easing'],
);

export const PinnedList = effectStory(
    'pinned-list',
    'Pinned List',
    'list',
    'Перемещает закреплённый элемент на новое место после сортировки списка приложением.',
    ['duration', 'delay', 'easing'],
);

export const ScrollProgress = effectStory(
    'scroll-progress',
    'Scroll Progress',
    'scroll',
    'Показывает долю прокрутки внутри контейнера.',
    [],
);
