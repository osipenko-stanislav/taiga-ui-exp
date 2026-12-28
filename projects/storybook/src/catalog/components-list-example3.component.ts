// Generated from demo/src/pages/components/list/examples/3/index.ts. Edit the demo source instead.
import {KeyValuePipe} from '@angular/common';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiHeader, TuiList} from '@taiga-ui/layout';
@Component({
    imports: [KeyValuePipe, TuiHeader, TuiList],
    templateUrl: './components-list-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly data = {
        Name: 'Taiga UI',
        Version: '5.22.0',
        Component: 'List',
    };
}
