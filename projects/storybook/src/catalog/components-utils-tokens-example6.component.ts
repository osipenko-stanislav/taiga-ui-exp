// Generated from demo/src/pages/components/utils/tokens/examples/6/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiLink} from '@taiga-ui/core';
@Component({
    imports: [RouterLink, TuiLink],
    templateUrl: './components-utils-tokens-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly routes = DemoRoute;
}
