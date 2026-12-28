// Generated from demo/src/pages/components/line-clamp/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiLineClamp} from '@taiga-ui/kit';
@Component({
    imports: [TuiDemo, TuiLineClamp],
    templateUrl: './components-line-clamp-apipreview.component.html',
    changeDetection,
})
export default class Page {
    protected linesLimit = 1;
    protected lineHeight = 24;
    protected maxWidth = 100;
    protected content = '';
    protected showHint = true;
    protected readonly examples = [
        'Styles change',
        'Expanding',
        'Resize parent container',
        'Clamp inside dropdown',
        'Custom content workaround',
        'Virtual content',
        'Custom font-size and line-height',
    ];
}
