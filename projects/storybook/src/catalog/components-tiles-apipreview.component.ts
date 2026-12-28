// Generated from demo/src/pages/components/tiles/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiTitle} from '@taiga-ui/core';
import {TuiTiles} from '@taiga-ui/kit';
@Component({
    imports: [TuiDemo, TuiTiles, TuiTitle],
    templateUrl: './components-tiles-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected debounce = 0;
    protected order = new Map<number, number>();
    protected width = 1;
    protected height = 1;
    protected readonly items = [
        {id: 1, name: 'John Cleese'},
        {id: 2, name: 'Eric Idle'},
        {id: 3, name: 'Graham Chapman'},
    ];
    protected readonly examples = ['Basic', 'Vertical', 'Nested tiles', 'Table'];
}
