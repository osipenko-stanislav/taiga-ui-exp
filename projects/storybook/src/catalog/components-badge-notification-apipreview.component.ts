// Generated from demo/src/pages/components/badge-notification/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiLabel, type TuiSizeL, type TuiSizeXS} from '@taiga-ui/core';
import {TuiBadgeNotification} from '@taiga-ui/kit';
@Component({
    imports: [TuiBadgeNotification, TuiDemo, TuiLabel],
    templateUrl: './components-badge-notification-apipreview.component.html',
    changeDetection,
})
export default class Example {
    protected readonly sizeVariants: ReadonlyArray<TuiSizeL | TuiSizeXS> = [
        'l',
        'm',
        's',
        'xs',
    ];
    protected size = this.sizeVariants[0]!;
    protected readonly examples = ['Basic', 'Custom color'];
}
