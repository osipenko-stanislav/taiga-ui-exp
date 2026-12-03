import {type Meta, type StoryObj} from '@storybook/angular';

import {TuiOtusDimensions} from './otus-dimensions.component';

const meta = {
    id: 'documentation-styles-layout-otus-global-dimensions',
    title: 'Основы/Размеры/Глобальные размеры OTUS',
    tags: ['autodocs'],
    component: TuiOtusDimensions,
    parameters: {controls: {disable: true}},
} satisfies Meta<TuiOtusDimensions>;

export default meta;

export const Tokens: StoryObj<TuiOtusDimensions> = {name: 'Размерная шкала'};
