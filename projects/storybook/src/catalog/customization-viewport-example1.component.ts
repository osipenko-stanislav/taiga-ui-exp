// Generated from demo/src/pages/customization/viewport/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiInjectElement} from '@taiga-ui/cdk';
import {tuiAsViewport, TuiDropdown, TuiRectAccessor} from '@taiga-ui/core';
@Component({
    imports: [TuiDropdown],
    templateUrl: './customization-viewport-example1.component.html',
    encapsulation,
    changeDetection,
    providers: [tuiAsViewport(Example)],
})
export default class Example extends TuiRectAccessor {
    private readonly el = tuiInjectElement();
    public readonly type = 'viewport';
    public getClientRect(): DOMRect {
        return this.el.getBoundingClientRect();
    }
}
