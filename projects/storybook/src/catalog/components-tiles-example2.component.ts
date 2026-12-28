// Generated from demo/src/pages/components/tiles/examples/2/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTiles} from '@taiga-ui/kit';
@Component({
    imports: [TuiTiles],
    templateUrl: './components-tiles-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items = inject<readonly string[]>('Pythons' as any);
    protected order = new Map();
}
