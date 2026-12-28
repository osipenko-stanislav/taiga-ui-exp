// Generated from demo/src/pages/components/utils/tokens/examples/1/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TUI_BREAKPOINT} from '@taiga-ui/core';
@Component({
    templateUrl: './components-utils-tokens-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly breakpoint = inject(TUI_BREAKPOINT);
}
