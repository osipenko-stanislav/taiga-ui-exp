// Generated from demo/src/pages/customization/portals/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, type EmbeddedViewRef, inject, type TemplateRef} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiButton, TuiIcon} from '@taiga-ui/core';
import {CustomPortalService} from '../example/helpers/portals-1/service';
@Component({
    selector: 'tui-portals-example-1',
    imports: [OtusMotionDirective, TuiButton, TuiIcon],
    templateUrl: './customization-portals-example1.component.html',
    changeDetection,
})
export default class Example {
    private readonly customPortalService = inject(CustomPortalService);
    protected templates: Array<EmbeddedViewRef<unknown>> = [];
    protected addTemplate(template: TemplateRef<unknown>): void {
        this.templates.push(this.customPortalService.add(template));
    }
    protected removeTemplate(): void {
        this.templates.pop()?.destroy();
    }
}
