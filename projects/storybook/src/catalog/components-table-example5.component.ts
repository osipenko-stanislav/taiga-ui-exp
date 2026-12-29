import {
    CdkFixedSizeVirtualScroll,
    CdkVirtualForOf,
    CdkVirtualScrollViewport,
} from '@angular/cdk/scrolling';
import {ChangeDetectionStrategy, Component} from '@angular/core';
import {type TuiComparator, TuiTable} from '@taiga-ui/addon-table';
import {TuiDay} from '@taiga-ui/cdk';
import {TuiScrollControls, TuiScrollRef} from '@taiga-ui/core';

interface User {
    readonly dob: TuiDay;
    readonly name: string;
}
const TODAY = TuiDay.currentLocal();
const FIRST = [
    'Иван',
    'Анна',
    'Яков',
    'Ирина',
    'Денис',
    'Вера',
    'Лев',
    'Мария',
    'Ян',
    'Мария',
];

const LAST = ['Ким', 'Ли', 'Жук', 'Райс', 'Бек', 'Грин', 'Коваль', 'Нгуен', 'Рой', 'Чен'];
const DATA: readonly User[] = Array.from({length: 300}, () => ({
    name: `${LAST[Math.floor(Math.random() * 10)]}, ${FIRST[Math.floor(Math.random() * 10)]}`,
    dob: TODAY.append({day: -Math.floor(Math.random() * 4000) - 7500}),
}));

function getAge({dob}: User): number {
    const years = TODAY.year - dob.year;
    const months = TODAY.month - dob.month;
    const days = TODAY.day - dob.day;

    return months < 0 || (months === 0 && days < 0) ? years - 1 : years;
}

@Component({
    imports: [
        CdkFixedSizeVirtualScroll,
        CdkVirtualForOf,
        CdkVirtualScrollViewport,
        TuiScrollControls,
        TuiScrollRef,
        TuiTable,
    ],
    templateUrl: './components-table-example5.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TuiTableExample5 {
    protected readonly data = DATA;
    protected readonly getAge = getAge;
    protected readonly ageSorter: TuiComparator<User> = (a: User, b: User) =>
        getAge(a) - getAge(b);
}
