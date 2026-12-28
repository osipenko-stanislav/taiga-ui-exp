// Generated from demo/src/pages/components/header/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {KeyValuePipe} from '@angular/common';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiTitle} from '@taiga-ui/core';
import {TuiHeader} from '@taiga-ui/layout';
@Component({
    imports: [KeyValuePipe, OtusMotionDirective, TuiButton, TuiHeader, TuiTitle],
    templateUrl: './components-header-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly variants = {
        'A rather long title': 'Long action text',
        'Long title text': 'OK',
        Title: 'Even Longer action text',
    };
}
