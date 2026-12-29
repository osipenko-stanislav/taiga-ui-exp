import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {type TuiSortDirection, TuiTable} from '@taiga-ui/addon-table';

@Component({
    imports: [TuiTable],
    templateUrl: './components-table-playground.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TuiTablePlayground {
    public readonly size = input<'l' | 'm' | 's'>('m');
    public readonly direction = input<TuiSortDirection>(1);

    protected readonly students = [
        {name: 'Лев Ким', score: 84},
        {name: 'Мария Орлова', score: 92},
        {name: 'Вера Жук', score: 76},
    ];

    protected readonly byScore = (a: {score: number}, b: {score: number}): number =>
        a.score - b.score;
}
