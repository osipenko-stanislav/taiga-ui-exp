// Generated from demo/src/pages/directives/sensitive/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiSensitive} from '@taiga-ui/kit';
@Component({
    imports: [TuiDemo, TuiSensitive],
    templateUrl: './directives-sensitive-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected sensitive = true;
    protected readonly examples = ['Basic', 'Components'];
}
