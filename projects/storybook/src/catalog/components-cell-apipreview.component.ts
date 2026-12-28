// Generated from demo/src/pages/components/cell/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {tuiDocExampleOptionsProvider} from '@taiga-ui/addon-doc';
import {TuiCell, type TuiCellOptions, TuiTitle} from '@taiga-ui/core';
import {TuiAvatar} from '@taiga-ui/kit';
@Component({
    imports: [TuiAvatar, TuiCell, TuiDemo, TuiTitle],
    templateUrl: './components-cell-apipreview.component.html',
    changeDetection,
    providers: [tuiDocExampleOptionsProvider({fullsize: true})],
})
export default class Example {
    protected sizes = ['l', 'm', 's'] as const;
    protected size: TuiCellOptions['size'] = this.sizes[0];
    protected heights = ['normal', 'compact', 'spacious'] as const;
    protected height: TuiCellOptions['height'] = this.heights[0];
    protected readonly examples = [
        'Basic',
        'Label',
        'Left side',
        'Right side',
        'Long content',
        'Actions',
        'Combinations',
        'Connected',
        'Disabled state',
        'Stretch',
        'Responsive',
    ];
}
