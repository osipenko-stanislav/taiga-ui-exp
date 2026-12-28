// Generated from demo/src/pages/components/popout/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject, signal, type TemplateRef} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {TuiAutoFocus} from '@taiga-ui/cdk';
import {TuiButton, TuiInput} from '@taiga-ui/core';
import {TuiPopoutService} from '@taiga-ui/experimental';
import {TuiCard} from '@taiga-ui/layout';
import {type Subscription} from 'rxjs';
@Component({
    imports: [
        FormsModule,
        TuiAutoFocus,
        OtusMotionDirective,
        TuiButton,
        TuiCard,
        TuiInput,
    ],
    templateUrl: './components-popout-example1.component.html',
    changeDetection,
})
export default class Example {
    private readonly popout = inject(TuiPopoutService);
    private sub: Subscription | null = null;
    protected readonly value = signal('Value');
    protected toggle(content: TemplateRef<any>): void {
        if (this.sub) {
            this.sub.unsubscribe();
            this.sub = null;
        } else {
            this.sub = this.popout
                .open(content, {
                    title: 'Page',
                    features: {
                        width: 320,
                        height: 160,
                        left: 600,
                        top: 300,
                    },
                })
                .subscribe({
                    complete: () => {
                        this.sub = null;
                    },
                });
        }
    }
}
