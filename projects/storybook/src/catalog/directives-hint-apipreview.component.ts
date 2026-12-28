// Generated from demo/src/pages/directives/hint/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiHint} from '@taiga-ui/core';
import {TuiBadge} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [TuiBadge, TuiDemo, TuiHint],
    templateUrl: './directives-hint-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected readonly examples = ['Basic', 'Customizing', 'Nested', 'Auto', 'Form'];
    protected showDelay = 500;
    protected hideDelay = 200;
    protected readonly routes = DemoRoute;
}
