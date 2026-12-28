// Generated from demo/src/pages/markup/colors/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TUI_DARK_MODE} from '@taiga-ui/core';
import {
    BACKGROUNDS,
    CHARTS,
    OTHERS,
    STATUSES,
    TEXT,
} from '../example/helpers/markup-colors/constants';
import {TableColors} from '../example/helpers/markup-colors/index';
@Component({
    imports: [TableColors, TuiDemo],
    templateUrl: './markup-colors-backgrounds.component.html',
    changeDetection,
})
export default class Page {
    protected readonly darkMode = inject(TUI_DARK_MODE);
    protected readonly backgrounds = BACKGROUNDS;
    protected readonly text = TEXT;
    protected readonly statuses = STATUSES;
    protected readonly others = OTHERS;
    protected readonly charts = CHARTS;
}
