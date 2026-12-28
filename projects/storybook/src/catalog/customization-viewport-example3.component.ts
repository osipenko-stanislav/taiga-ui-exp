// Generated from demo/src/pages/customization/viewport/examples/3/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {ChangeDetectionStrategy, Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiInjectElement} from '@taiga-ui/cdk';
import {
    tuiAsViewport,
    TuiButton,
    TuiHint,
    type TuiHintDirection,
    TuiLink,
    type TuiRectAccessor,
} from '@taiga-ui/core';
import {TuiSegmented} from '@taiga-ui/kit';
@Component({
    selector: 'portal-host',
    template: '<ng-content />',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [tuiAsViewport(PortalHost)],
})
class PortalHost implements TuiRectAccessor {
    private readonly el = tuiInjectElement();
    public readonly type = 'viewport';
    public getClientRect(): DOMRect {
        return this.el.getBoundingClientRect();
    }
}
@Component({
    imports: [
        FormsModule,
        PortalHost,
        OtusMotionDirective,
        TuiButton,
        TuiHint,
        TuiLink,
        TuiSegmented,
    ],
    templateUrl: './customization-viewport-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected hintShown = false;
    protected directions: TuiHintDirection[] = ['top', 'start', 'end', 'bottom'];
    protected selected = this.directions[0]!;
    protected toggleHint(): void {
        this.hintShown = !this.hintShown;
    }
}
