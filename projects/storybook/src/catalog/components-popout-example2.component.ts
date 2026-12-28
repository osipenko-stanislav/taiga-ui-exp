// Generated from demo/src/pages/components/popout/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject, signal} from '@angular/core';
import {changeDetection} from '../example/compat';
import {WA_DOCUMENT_PIP} from '@ng-web-apis/experimental';
import {TuiButton, TuiNotification} from '@taiga-ui/core';
import {TuiPopoutService} from '@taiga-ui/experimental';
import {PolymorpheusComponent} from '@taiga-ui/polymorpheus';
import {type Subscription} from 'rxjs';
import {Popout} from '../example/helpers/popout-2/popout';
@Component({
    imports: [OtusMotionDirective, TuiButton, TuiNotification],
    templateUrl: './components-popout-example2.component.html',
    changeDetection,
})
export default class Example {
    protected readonly popout = inject(TuiPopoutService);
    protected readonly supported = !!inject(WA_DOCUMENT_PIP)?.requestWindow;
    protected readonly subscription = signal<Subscription | null>(null);
    protected open(): void {
        this.subscription.set(
            this.popout
                .open(new PolymorpheusComponent(Popout), {
                    pip: true,
                    features: {height: 480, width: 320},
                })
                .subscribe({complete: () => this.subscription.set(null)}),
        );
    }
}
