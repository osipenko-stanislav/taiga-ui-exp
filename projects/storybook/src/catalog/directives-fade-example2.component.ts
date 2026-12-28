// Generated from demo/src/pages/directives/fade/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiLink} from '@taiga-ui/core';
import {TuiFade} from '@taiga-ui/kit';
@Component({
    imports: [TuiFade, TuiLink],
    templateUrl: './directives-fade-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected expanded = false;
    protected toggle(): void {
        this.expanded = !this.expanded;
    }
}
