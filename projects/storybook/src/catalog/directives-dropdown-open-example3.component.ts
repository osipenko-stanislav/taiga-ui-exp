// Generated from demo/src/pages/directives/dropdown-open/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiDataList, TuiDropdown, TuiIcon, TuiLink} from '@taiga-ui/core';
import {TuiChevron} from '@taiga-ui/kit';
@Component({
    imports: [TuiChevron, TuiDataList, TuiDropdown, TuiIcon, TuiLink],
    templateUrl: './directives-dropdown-open-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected open = false;
    protected readonly items = [
        ['By interest', 'By genre', 'By release year', 'By subject'],
        ['Ascending', 'Descending'],
    ];
    protected primary = 'By genre';
    protected ascending = false;
    protected onClick(item: string): void {
        if (this.items[0]?.includes(item)) {
            this.primary = item;
            return;
        }
        this.ascending = item === this.items[1]?.[0];
    }
    protected itemIsActive(item: string): boolean {
        return (
            item === this.primary ||
            (this.ascending && item === this.items[1]?.[0]) ||
            (!this.ascending && item === this.items[1]?.[1])
        );
    }
}
