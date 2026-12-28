// Generated from demo/src/pages/components/file/examples/1/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {
    TuiButton,
    TuiButtonX,
    TuiCell,
    TuiIcon,
    TuiLoader,
    type TuiSizeL,
    type TuiSizeS,
    type TuiSizeXS,
    TuiTitle,
} from '@taiga-ui/core';
import {TUI_FILE_OPTIONS_OPTIONS, TuiFile} from '@taiga-ui/experimental';
import {TuiAvatar, TuiProgress, TuiSegmented, TuiSkeleton} from '@taiga-ui/kit';
@Component({
    imports: [
        FormsModule,
        TuiAvatar,
        OtusMotionDirective,
        TuiButton,
        TuiButtonX,
        TuiCell,
        TuiFile,
        TuiIcon,
        TuiLoader,
        TuiProgress,
        TuiSegmented,
        TuiSkeleton,
        TuiTitle,
    ],
    templateUrl: './components-file-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly size = signal(inject(TUI_FILE_OPTIONS_OPTIONS).size);
    protected readonly content = [
        'icon',
        'button',
        'progress',
        'loader',
        'image',
        'error',
    ];
    protected getSize(size: TuiSizeL | TuiSizeS): TuiSizeXS {
        switch (size) {
            case 'l':
                return 'm';
            case 'm':
                return 's';
            case 's':
                return 'xs';
        }
    }
}
