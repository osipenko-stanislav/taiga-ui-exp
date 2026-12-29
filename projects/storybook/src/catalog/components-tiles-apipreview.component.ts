import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiTitle} from '@taiga-ui/core';
import {TuiTiles} from '@taiga-ui/kit';
@Component({
    imports: [TuiTiles, TuiTitle],
    templateUrl: './components-tiles-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected debounce = 0;
    @Input() protected order = new Map<number, number>();
    protected width = 1;
    protected height = 1;
    protected readonly items = [
        {id: 1, name: 'John Cleese'},
        {id: 2, name: 'Eric Idle'},
        {id: 3, name: 'Graham Chapman'},
    ];
    protected readonly examples = ['Basic', 'Vertical', 'Nested tiles', 'Table'];
}
