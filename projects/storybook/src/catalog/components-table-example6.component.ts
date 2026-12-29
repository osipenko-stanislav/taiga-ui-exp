import {ChangeDetectionStrategy, Component} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {TuiTable} from '@taiga-ui/addon-table';
import {TuiButton} from '@taiga-ui/core';

@Component({
    imports: [OtusMotionDirective, TuiButton, TuiTable],
    templateUrl: './components-table-example6.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TuiTableExample6 {
    protected data: Array<Record<string, number | string>> = [
        {Номер: 1, Студент: 'Лев Ким'},
    ];

    protected get columns(): string[] {
        return Object.keys(this.data.at(0) ?? {});
    }

    protected addColumn(): void {
        this.data = this.data.map((item) => ({
            ...item,
            [`Модуль ${this.columns.length - 1}`]: 'Нет оценки',
        }));
    }

    protected addRows(): void {
        this.data = [
            ...this.data,
            {
                ...this.data.at(0),
                Номер: this.data.length + 1,
                Студент: `Студент № ${this.data.length + 1}`,
            },
        ];
    }
}
