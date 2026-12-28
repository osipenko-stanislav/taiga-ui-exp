// Generated from demo/src/pages/directives/element/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, ElementRef} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiElement} from '@taiga-ui/cdk';
import {TuiButton} from '@taiga-ui/core';
import {TuiAvatar} from '@taiga-ui/kit';
@Component({
    imports: [TuiAvatar, OtusMotionDirective, TuiButton, TuiElement],
    templateUrl: './directives-element-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected isLink(component: unknown): boolean {
        return component instanceof TuiAvatar;
    }
    protected isElement(element: unknown): boolean {
        return element instanceof ElementRef;
    }
}
