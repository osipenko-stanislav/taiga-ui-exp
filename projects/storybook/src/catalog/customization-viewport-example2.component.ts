// Generated from demo/src/pages/customization/viewport/examples/2/index.ts. Edit the demo source instead.
import {ChangeDetectionStrategy, Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {
    tuiInjectElement,
    TuiPortals,
    TuiPortalService,
    tuiProvide,
    TuiVCR,
} from '@taiga-ui/cdk';
import {
    tuiAsViewport,
    TuiDropdown,
    TuiPopupService,
    type TuiRectAccessor,
} from '@taiga-ui/core';
@Component({
    selector: 'portal-host',
    imports: [TuiVCR],
    template: `
        <ng-content />
        <ng-container tuiVCR />
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [tuiProvide(TuiPortalService, TuiPopupService), tuiAsViewport(PortalHost)],
})
class PortalHost extends TuiPortals implements TuiRectAccessor {
    private readonly el = tuiInjectElement();
    public readonly type = 'viewport';
    public getClientRect(): DOMRect {
        return this.el.getBoundingClientRect();
    }
}
@Component({
    imports: [PortalHost, TuiDropdown],
    templateUrl: './customization-viewport-example2.component.html',
    encapsulation,
    changeDetection,
    providers: [TuiPopupService],
})
export default class Example {}
