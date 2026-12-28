// Generated from demo/src/pages/components/tiles/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon} from '@taiga-ui/core';
import {TuiTiles} from '@taiga-ui/kit';
@Component({
    imports: [TuiIcon, TuiTiles],
    templateUrl: './components-tiles-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items = [
        {name: 'John Cleese', role: 'Actor', email: 'john.cleese@example.com'},
        {name: 'Eric Idle', role: 'Actor', email: 'eric.idle@example.com'},
        {name: 'Graham Chapman', role: 'Actor', email: 'graham.chapman@example.com'},
        {name: 'Michael Palin', role: 'Actor', email: 'michael.palin@example.com'},
    ];
    protected order = new Map();
}
