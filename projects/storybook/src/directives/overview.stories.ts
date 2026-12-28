import {type Meta, type StoryObj} from '@storybook/angular';

const meta = {
    id: 'directives-overview',
    title: 'Directives/Overview',
    tags: ['autodocs'],
    parameters: {controls: {disable: true}},
} satisfies Meta;

export default meta;

export const Overview: StoryObj = {
    name: 'Обзор директив',
    render: () => ({
        template: `
            <a href="./?path=/docs/directives-motion--docs" target="_top">Motion</a>
            <p>Задайте уровень движения для приложения, области интерфейса или одной кнопки.</p>
        `,
    }),
};
