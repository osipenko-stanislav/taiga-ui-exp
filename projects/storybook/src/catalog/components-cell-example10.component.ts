// Generated from demo/src/pages/components/cell/examples/10/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiSheetDialog, type TuiSheetDialogOptions} from '@taiga-ui/addon-mobile';
import {TuiButton, TuiCell, TuiCellStretch, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar, TuiBadgeNotification} from '@taiga-ui/kit';
import {TuiCardLarge} from '@taiga-ui/layout';
@Component({
    imports: [
        TuiAvatar,
        TuiBadgeNotification,
        OtusMotionDirective,
        TuiButton,
        TuiCardLarge,
        TuiCell,
        TuiCellStretch,
        TuiSheetDialog,
        TuiTitle,
    ],
    templateUrl: './components-cell-example10.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected open = false;
    protected readonly options: Partial<TuiSheetDialogOptions> = {
        label: 'Navigation',
        closable: true,
    };
    protected readonly items = [
        {
            icon: '@otus.outline.eye-lined',
            title: 'Show more',
            subtitle: 'Ctrl + Shift + M',
        },
        {
            icon: '@otus.outline.mail-01-lined',
            title: 'Send message',
            subtitle: 'Keep it short',
        },
        {
            icon: '@otus.outline.lock-01-lined',
            title: 'Access',
            subtitle: 'Block your account',
        },
    ];
}
