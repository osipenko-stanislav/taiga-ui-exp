// Generated from demo/src/pages/components/items-with-more/examples/1/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiItem} from '@taiga-ui/cdk';
import {TuiChip, TuiItemsWithMore} from '@taiga-ui/kit';
@Component({
    imports: [TuiChip, TuiItem, TuiItemsWithMore],
    templateUrl: './components-items-with-more-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items = inject<readonly string[]>('Pythons' as any);
    protected readonly required = 3;
    protected getRemaining(index: number): number {
        const offset = index < this.required ? index + 2 : index + 1;
        return this.items.length - offset;
    }
}
