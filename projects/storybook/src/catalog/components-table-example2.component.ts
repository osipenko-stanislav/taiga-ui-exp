import {ChangeDetectionStrategy, Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TuiTable, TuiTableControl} from '@taiga-ui/addon-table';
import {
    TuiCell,
    TuiCheckbox,
    TuiDropdown,
    TuiIcon,
    TuiLink,
    TuiTitle,
} from '@taiga-ui/core';
import {
    TuiAutoColorPipe,
    TuiAvatar,
    TuiBadge,
    TuiChip,
    TuiInitialsPipe,
    TuiItemsWithMore,
    TuiProgressBar,
    TuiRadioList,
    TuiStatus,
} from '@taiga-ui/kit';
import {TuiItemGroup} from '@taiga-ui/layout';

@Component({
    imports: [
        FormsModule,
        TuiAutoColorPipe,
        TuiAvatar,
        TuiBadge,
        TuiCell,
        TuiCheckbox,
        TuiChip,
        TuiDropdown,
        TuiIcon,
        TuiInitialsPipe,
        TuiItemGroup,
        TuiItemsWithMore,
        TuiLink,
        TuiProgressBar,
        TuiRadioList,
        TuiStatus,
        TuiTable,
        TuiTableControl,
        TuiTitle,
    ],
    templateUrl: './components-table-example2.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TuiTableExample2 {
    protected readonly sizes = ['l', 'm', 's'] as const;
    protected size = this.sizes[0];
    protected selected: Array<{cell: {email: string}}> = [];
    protected readonly data = [
        {
            name: 'Алина Белова',
            email: 'belova@example.org',
            status: 'Сдано',
            progress: 100,
            topic: 'Поиск маршрута',
            tags: ['Графы', 'Python'],
        },
        {
            name: 'Лев Ким',
            email: 'kim@example.org',
            status: 'В работе',
            progress: 60,
            topic: 'Анализ расписания',
            tags: ['SQL', 'Python', 'Статистика', 'Графы'],
        },
        {
            name: 'Софья Ли',
            email: 'li@example.org',
            status: 'Не начато',
            progress: 0,
            topic: 'Прогноз посещаемости',
            tags: ['Регрессия'],
        },
    ].map((student, i) => ({
        cell: student,
        checkbox: {title: `АБ-0${i + 1}`, subtitle: 'Группа 21'},
        title: {
            title: student.topic,
            icon: '@tui.file',
            chip: '',
            subtitle: 'Курсовая работа',
        },
        items: student.tags,
        status: {
            value: student.status,
            color:
                student.progress === 100
                    ? 'var(--tui-status-positive)'
                    : 'var(--tui-text-secondary)',
        },
        progress: student.progress,
    }));

    protected get recipients(): string {
        return this.selected.map((row) => row.cell.email).join(',');
    }
}
