import {ChangeDetectionStrategy, Component} from '@angular/core';
import {FormsModule, type ValidatorFn} from '@angular/forms';
import {WaIntersectionObserver} from '@ng-web-apis/intersection-observer';
import {type TuiComparator, TuiTable} from '@taiga-ui/addon-table';
import {TuiDay, tuiDefaultSort, TuiValidator} from '@taiga-ui/cdk';
import {
    TuiIcon,
    TuiNumberFormat,
    TuiScrollbar,
    tuiScrollbarOptionsProvider,
} from '@taiga-ui/core';
import {
    TuiChevron,
    TuiDataListWrapper,
    TuiFormatNumberPipe,
    TuiInputDate,
    TuiInputNumber,
    TuiSelect,
    TuiTextarea,
} from '@taiga-ui/kit';

interface Item {
    readonly date: TuiDay;
    readonly name: string;
    readonly price: number;
    readonly quantity: number;
    readonly unit: string;
}
@Component({
    imports: [
        FormsModule,
        TuiChevron,
        TuiDataListWrapper,
        TuiFormatNumberPipe,
        TuiIcon,
        TuiInputDate,
        TuiInputNumber,
        TuiNumberFormat,
        TuiScrollbar,
        TuiSelect,
        TuiTable,
        TuiTextarea,
        TuiValidator,
        WaIntersectionObserver,
    ],
    templateUrl: './components-table-example3.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [tuiScrollbarOptionsProvider({mode: 'hidden'})],
})
export default class TuiTableExample3 {
    protected readonly options = {updateOn: 'blur'} as const;
    protected readonly units = ['шт.', 'кг', 'м'];
    protected pythons: readonly Item[] = [
        {
            name: 'Спектрометр',
            price: 999999,
            quantity: 1,
            unit: this.units.at(0) ?? '',
            date: TuiDay.currentLocal(),
        },
        {
            name: 'Кабель',
            price: 29.95,
            quantity: 5,
            unit: this.units.at(2) ?? '',
            date: TuiDay.currentLocal().append({day: -42}),
        },
        {
            name: 'Штатив',
            price: 499,
            quantity: 2,
            unit: this.units.at(0) ?? '',
            date: TuiDay.currentLocal().append({day: -237}),
        },
    ];

    protected starwars: readonly Item[] = [
        {
            name: 'Проектор',
            price: 4999,
            quantity: 3,
            unit: this.units.at(0) ?? '',
            date: TuiDay.currentLocal(),
        },
        {
            name: 'Планшет',
            price: 19999,
            quantity: 1,
            unit: this.units.at(0) ?? '',
            date: TuiDay.currentLocal().append({day: -237}),
        },
        {
            name: 'Маркер',
            price: 14.95,
            quantity: 5,
            unit: this.units.at(0) ?? '',
            date: TuiDay.currentLocal().append({day: -42}),
        },
    ];

    protected readonly columns = [
        'name',
        'price',
        'quantity',
        'unit',
        'date',
        'total',
    ] as const;

    protected readonly minPrice: ValidatorFn = ({value}) =>
        value > 400 ? null : {minPrice: 'Цена должна превышать 400 ₽'};

    protected readonly totalSorter: TuiComparator<Item> = (a, b) =>
        tuiDefaultSort(a.price * a.quantity, b.price * b.quantity);

    protected trackByIndex(index: number): number {
        return index;
    }

    protected getTotal({price, quantity}: Item): number {
        return price * quantity;
    }

    protected onValueChange<K extends keyof Item>(
        value: Item[K],
        key: K,
        current: Item,
        data: readonly Item[],
    ): void {
        const updated = {...current, [key]: value};

        this.pythons =
            data === this.pythons
                ? this.pythons.map((item) => (item === current ? updated : item))
                : this.pythons;
        this.starwars =
            data === this.starwars
                ? this.starwars.map((item) => (item === current ? updated : item))
                : this.starwars;
    }
}
