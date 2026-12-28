// Generated from demo/src/pages/components/breadcrumbs/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiItem} from '@taiga-ui/cdk';
import {TuiHint, TuiLink, TuiTitle} from '@taiga-ui/core';
import {TuiBreadcrumbs, tuiBreadcrumbsOptionsProvider, TuiFade} from '@taiga-ui/kit';
@Component({
    imports: [RouterLink, TuiBreadcrumbs, TuiFade, TuiHint, TuiItem, TuiLink, TuiTitle],
    templateUrl: './components-breadcrumbs-example2.component.html',
    encapsulation,
    changeDetection,
    providers: [tuiBreadcrumbsOptionsProvider({icon: '/'})],
})
export default class Example {
    protected readonly fade = DemoRoute.Fade;
    protected readonly items = [
        'First item',
        'Very very long second item that must overflow',
        'Third item',
        'One last super long item that is never gonna fit',
    ];
}
