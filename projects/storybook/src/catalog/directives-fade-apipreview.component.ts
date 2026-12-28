// Generated from demo/src/pages/directives/fade/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiFade} from '@taiga-ui/kit';
@Component({
    imports: [TuiDemo, TuiFade],
    templateUrl: './directives-fade-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected readonly examples = [
        'Basic',
        'Multiline',
        'Vertical',
        'Hyphens',
        'InputChip',
    ];
    protected lineHeight = '100%';
    protected size = '1.5em';
    protected offset = '0em';
}
