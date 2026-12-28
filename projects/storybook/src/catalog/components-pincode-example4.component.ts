// Generated from demo/src/pages/components/pincode/examples/4/index.ts. Edit the demo source instead.
import {Component, resource, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiLoader} from '@taiga-ui/core';
import {TuiPincode} from '@taiga-ui/kit';
const CORRECT = '1234';
async function fakeApiInvalidate(pin: string): Promise<boolean> {
    return new Promise((resolve) => setTimeout(() => resolve(pin !== CORRECT), 1000));
}
@Component({
    imports: [FormsModule, TuiLoader, TuiPincode],
    templateUrl: './components-pincode-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly verification = resource({
        request: () => this.pin(),
        loader: async ({request}) =>
            request.length === 4 ? fakeApiInvalidate(request) : null,
    });
    protected readonly done = signal(false);
    protected readonly pin = signal('');
    protected onFinished(): void {
        if (this.verification.value() === false) {
            setTimeout(() => this.done.set(true), 2000);
        }
    }
}
