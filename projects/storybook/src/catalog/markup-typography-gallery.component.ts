// Generated from demo/src/pages/markup/typography/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo, TuiFont} from '../example/demo-utils';
import {TuiTable} from '@taiga-ui/addon-table';
@Component({
    imports: [TuiDemo, TuiFont, TuiTable],
    templateUrl: './markup-typography-gallery.component.html',
    changeDetection,
})
export default class Page {
    protected readonly typefaces = [
        {
            name: 'CU Serif',
            family: 'var(--tui-typography-family-cu-serif)',
            style: 'normal',
            weight: 400,
            stretch: 'normal',
        },
        {
            name: 'CU Serif Italic',
            family: 'var(--tui-typography-family-cu-serif)',
            style: 'italic',
            weight: 400,
            stretch: 'normal',
        },
        {
            name: 'CU Serif Bold',
            family: 'var(--tui-typography-family-cu-serif)',
            style: 'normal',
            weight: 700,
            stretch: 'normal',
        },
        {
            name: 'CU Serif Condensed',
            family: 'var(--tui-typography-family-cu-serif)',
            style: 'normal',
            weight: 400,
            stretch: 'condensed',
        },
    ] as const;
    protected readonly tabs = ['Headings', 'Body', 'UI'] as const;
    protected readonly sections = {
        Headings: {
            title: 'Заголовки',
            description:
                'Medeo Semibold 600. Плотность букв настроена по размеру заголовка.',
        },
        Body: {
            title: 'Наборный текст · Regular content',
            description:
                'Medeo Regular 400. Более свободный интерлиньяж для абзацев и длинного текста.',
        },
        UI: {
            title: 'UI-текст · Reduced line height',
            description:
                'Medeo Regular 400. Тот же размер шрифта, но более компактный интерлиньяж для интерфейса.',
        },
        'CU Serif': {
            title: 'CU Serif',
            description:
                'CU Serif используется для акцентных заголовков и примеров с засечками.',
        },
    };
    protected readonly comparison = [
        'Учимся новому каждый день.',
        'Обмениваемся идеями.',
        'Находим решения вместе.',
    ];
    protected readonly groups = {
        Headings: [
            '--tui-typography-heading-h1',
            '--tui-typography-heading-h2',
            '--tui-typography-heading-h3',
            '--tui-typography-heading-h4',
            '--tui-typography-heading-h5',
            '--tui-typography-heading-h6',
        ],
        Body: [
            '--tui-typography-body-l',
            '--tui-typography-body-m',
            '--tui-typography-body-s',
            '--tui-typography-body-xs',
        ],
        UI: [
            '--tui-typography-ui-l',
            '--tui-typography-ui-m',
            '--tui-typography-ui-s',
            '--tui-typography-ui-xs',
            '--tui-typography-ui-2xs',
        ],
        'CU Serif': [],
    };
}
