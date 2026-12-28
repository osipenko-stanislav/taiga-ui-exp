// Generated from demo/src/pages/components/items-with-more/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiItem} from '@taiga-ui/cdk';
import {TuiChip, TuiItemsWithMore} from '@taiga-ui/kit';
@Component({
    imports: [TuiChip, TuiItem, TuiItemsWithMore],
    templateUrl: './components-items-with-more-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items = [
        'one',
        'two',
        'three',
        'four',
        'five',
        'six',
        'seven',
        'eight',
        'nine',
        'ten',
        'eleven',
        'twelve',
    ];
    protected linesLimit = 2;
    protected lastIndex = Infinity;
    protected getRemaining(index: number): number {
        const offset = index + 1;
        return this.items.length - offset;
    }
}
