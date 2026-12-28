// Generated from demo/src/pages/components/floating-container/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiButton, TuiCell, TuiExpand, TuiLabel, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar, TuiSwitch} from '@taiga-ui/kit';
import {TuiFloatingContainer} from '@taiga-ui/layout';
@Component({
    imports: [
        FormsModule,
        TuiAvatar,
        OtusMotionDirective,
        TuiButton,
        TuiCell,
        TuiDemo,
        TuiExpand,
        TuiFloatingContainer,
        TuiLabel,
        TuiSwitch,
        TuiTitle,
    ],
    templateUrl: './components-floating-container-apipreview.component.html',
    changeDetection,
})
export default class Example {
    protected floating = true;
    protected secondAction = false;
    protected readonly routes = DemoRoute;
    protected readonly examples = [
        'Basic',
        'Sheet',
        'Text',
        'Content',
        'Overlay',
        'Crossfade',
        'Compact',
    ];
    protected readonly colors = [
        '',
        'transparent',
        'var(--tui-background-elevation-1)',
        'var(--tui-background-base-alt)',
        'red',
        '#8a8db5',
        'rgba(255, 221, 45, 0.8)',
    ];
    protected color = this.colors[0]!;
}
