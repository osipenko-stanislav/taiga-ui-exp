// Generated from demo/src/pages/directives/dropdown-open/examples/5/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, Directive} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiInjectElement} from '@taiga-ui/cdk';
import {
    tuiAsPositionAccessor,
    TuiButton,
    TuiDropdown,
    TuiDropdownOpen,
    type TuiPoint,
    TuiPositionAccessor,
} from '@taiga-ui/core';
@Directive({
    selector: '[topRight]',
    providers: [tuiAsPositionAccessor(TopRightDirective)],
})
class TopRightDirective extends TuiPositionAccessor {
    private readonly el = tuiInjectElement();
    public readonly type = 'dropdown';
    public getPosition({height}: DOMRect): TuiPoint {
        const {right, top} = this.el.getBoundingClientRect();
        return [right, top - height];
    }
}
@Component({
    imports: [
        TopRightDirective,
        OtusMotionDirective,
        TuiButton,
        TuiDropdown,
        TuiDropdownOpen,
    ],
    templateUrl: './directives-dropdown-open-example5.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {}
