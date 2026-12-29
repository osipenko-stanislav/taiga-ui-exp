import {ChangeDetectionStrategy, Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {OtusMotionDirective} from '@otus-ui/core';
import {TuiTable} from '@taiga-ui/addon-table';
import {type TuiContext, type TuiStringHandler} from '@taiga-ui/cdk';
import {TuiButton, TuiTextfield} from '@taiga-ui/core';
import {
    TuiButtonSelect,
    TuiDataListWrapper,
    TuiFormatNumberPipe,
    TuiPagination,
} from '@taiga-ui/kit';

@Component({
    imports: [
        FormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiButtonSelect,
        TuiDataListWrapper,
        TuiFormatNumberPipe,
        TuiPagination,
        TuiTable,
        TuiTextfield,
    ],
    templateUrl: './components-table-example7.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TuiTableExample7 {
    protected index = 0;
    protected size = 5;
    protected readonly items = [5, 10, 20];
    protected readonly students = Array.from({length: 23}, (_, i) => ({
        name: `Заявка № ${1240 + i}`,
        balance: 100 - i * 2,
    }));

    protected get length(): number {
        return Math.ceil(this.students.length / this.size);
    }

    protected get data(): typeof this.students {
        return this.students.slice(this.index * this.size, (this.index + 1) * this.size);
    }

    protected readonly content: TuiStringHandler<TuiContext<number>> = ({$implicit}) =>
        `По ${$implicit} записей`;
}
