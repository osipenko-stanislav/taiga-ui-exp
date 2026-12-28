// Generated from demo/src/pages/components/file/examples/5/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAnimated} from '@taiga-ui/cdk';
import {TuiButton, TuiIcon, TuiLoader, TuiTitle} from '@taiga-ui/core';
import {TuiFile} from '@taiga-ui/experimental';
import {TuiProgressCircle, TuiSegmented} from '@taiga-ui/kit';
import {TuiSlides} from '@taiga-ui/layout';
@Component({
    imports: [
        FormsModule,
        TuiAnimated,
        OtusMotionDirective,
        TuiButton,
        TuiFile,
        TuiIcon,
        TuiLoader,
        TuiProgressCircle,
        TuiSegmented,
        TuiSlides,
        TuiTitle,
    ],
    templateUrl: './components-file-example5.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly orientations = ['horizontal', 'vertical'] as const;
    protected readonly state = signal('normal');
    protected readonly states = [
        'normal',
        'progress',
        'loader',
        'error',
        'button',
    ] as const;
}
