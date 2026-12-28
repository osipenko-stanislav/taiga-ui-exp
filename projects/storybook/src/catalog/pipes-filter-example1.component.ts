// Generated from demo/src/pages/pipes/filter/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTable} from '@taiga-ui/addon-table';
import {TuiFilterPipe} from '@taiga-ui/cdk';
export interface Item {
    readonly name: string;
    readonly price: number;
}
@Component({
    imports: [TuiFilterPipe, TuiTable],
    templateUrl: './pipes-filter-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items: readonly Item[] = [
        {
            name: 'Sword',
            price: 1000,
        },
        {
            name: 'Axe',
            price: 100,
        },
        {
            name: 'Spear',
            price: 500,
        },
    ];
    protected readonly matcher = (item: Item, search: number): boolean =>
        item.price > search;
}
