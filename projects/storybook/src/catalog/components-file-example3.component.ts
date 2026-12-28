// Generated from demo/src/pages/components/file/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon, TuiTitle} from '@taiga-ui/core';
import {TuiFile} from '@taiga-ui/experimental';
@Component({
    imports: [TuiFile, TuiIcon, TuiTitle],
    templateUrl: './components-file-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly orientations = ['horizontal', 'vertical'] as const;
}
