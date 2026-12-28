// Generated from demo/src/pages/components/input-phone/examples/1/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {WA_IS_IOS} from '@ng-web-apis/platform';
import {TuiInputPhone} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputPhone],
    templateUrl: './components-input-phone-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly isIos = inject(WA_IS_IOS);
    public value = '+71234567890';
    protected get pattern(): string | null {
        return this.isIos ? '+[0-9-]{1,20}' : null;
    }
}
