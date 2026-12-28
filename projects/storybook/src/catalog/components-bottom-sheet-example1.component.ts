// Generated from demo/src/pages/components/bottom-sheet/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, ElementRef, viewChild} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiBottomSheet} from '@taiga-ui/addon-mobile';
import {TuiButton, TuiScrollbar} from '@taiga-ui/core';
import {TuiMessage, TuiTextarea} from '@taiga-ui/kit';
import {TuiCardLarge} from '@taiga-ui/layout';
@Component({
    imports: [
        FormsModule,
        TuiBottomSheet,
        OtusMotionDirective,
        TuiButton,
        TuiCardLarge,
        TuiMessage,
        TuiScrollbar,
        TuiTextarea,
    ],
    templateUrl: './components-bottom-sheet-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly sheet = viewChild(TuiBottomSheet, {read: ElementRef<HTMLElement>});
    protected messages = ['Check that awesome bottom sheet out!'];
    protected value = '';
    protected onClick(message: string): void {
        this.messages = this.messages.concat(message);
        this.sheet()?.nativeElement.scrollTo({top: 0, behavior: 'smooth'});
    }
    protected onSubmit(): void {
        this.messages = this.messages.concat(this.value);
        this.value = '';
    }
}
