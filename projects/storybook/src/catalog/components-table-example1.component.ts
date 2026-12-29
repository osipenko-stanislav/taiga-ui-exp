import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {TuiTable} from '@taiga-ui/addon-table';
import {TuiButton} from '@taiga-ui/core';

@Component({
    imports: [TuiButton, TuiTable],
    templateUrl: './components-table-example1.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TuiTableExample1 {
    protected readonly state = signal('Ведомость');
    protected readonly states = [
        'Ведомость',
        'Загрузка',
        'Нет работ',
        'Нет совпадений',
        'Ошибка',
    ];

    protected readonly rows = [
        {name: 'Софья Ли', score: 0, status: 'Проверено'},
        {name: 'Лев Ким', score: null, status: 'На проверке'},
        {name: 'Ирина Зорина', score: null, status: 'Пропуск'},
    ];
}
