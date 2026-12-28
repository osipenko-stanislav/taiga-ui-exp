// Generated from demo/src/pages/components/reorder/examples/1/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiReorder} from '@taiga-ui/addon-table';
@Component({
    imports: [JsonPipe, TuiReorder],
    templateUrl: './components-reorder-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected items = inject<readonly string[]>('Pythons' as any);
    protected enabled = this.items;
}
