import {type Meta, type StoryObj} from '@storybook/angular';

import {TuiProcessExample} from './process.component';
import template from '!./process.component.html?otus-source';
import styles from '!./process.component.less?otus-source';
import component from '!./process.component.ts?otus-source';
import {exampleSource} from './source';

const meta = {
    id: 'components-timeline-process',
    title: 'Компоненты/Timeline/Этапы процесса',
    component: TuiProcessExample,
    tags: ['autodocs'],
    parameters: {
        ...exampleSource(component, template, styles),
        controls: {disable: true},
        otus: {
            description:
                'Горизонтальная последовательность завершённых, текущего и предстоящих этапов. Передайте индекс текущего этапа или null. На мобильном прокручивается только список этапов. Вложенные действия размещайте в Accordion рядом с индикатором прогресса.',
            related: [
                {title: 'Timeline', href: './?path=/docs/components-timeline--docs'},
                {title: 'Stepper', href: './?path=/docs/navigation-stepper--docs'},
            ],
        },
    },
} satisfies Meta<TuiProcessExample>;
export default meta;
type Story = StoryObj<TuiProcessExample>;
export const Current: Story = {name: 'Текущий этап'};
export const NoCurrent: Story = {name: 'Без текущего этапа', args: {currentIndex: null}};
export const Last: Story = {name: 'Последний этап', args: {currentIndex: 5}};
export const Mobile: Story = {
    name: 'Прокрутка к текущему этапу',
    globals: {viewport: {value: 'otus-mobile', isRotated: false}},
};
export const Empty: Story = {name: 'Без этапов', args: {empty: true}};
export const NoEndMarker: Story = {
    name: 'Без конечного маркера',
    args: {endMarker: 'none'},
};
export const FilledMarker: Story = {
    name: 'Заполненный конечный маркер',
    args: {endMarker: 'filled'},
};
export const NoSubtitle: Story = {
    name: 'Текущий этап без подписи',
    args: {showSubtitle: false},
};
export const WithAction: Story = {
    name: 'Раскрытие и действие',
    args: {withAccordion: true},
};
