// Generated from demo/src/pages/components/input-time/index.ts. Edit the demo source instead.
import {NO_ERRORS_SCHEMA} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {type MaskitoTimeMode} from '@maskito/kit';
import {TuiTime} from '@taiga-ui/cdk';
import {TuiInput} from '@taiga-ui/core';
import {TuiInputTime, TuiTimeFormat} from '@taiga-ui/kit';
@Component({
    schemas: [NO_ERRORS_SCHEMA],
    imports: [ReactiveFormsModule, TuiDemo, TuiInput, TuiInputTime, TuiTimeFormat],
    templateUrl: './components-input-time-apipreview.component.html',
    changeDetection,
})
export default class PageComponent {
    protected readonly routes = DemoRoute;
    protected readonly control = new FormControl(null);
    protected readonly examples = [
        'Mode',
        '12-hour format',
        'Separators',
        'Form control validation',
        'Options',
        'Textfield customization',
        'Strict mode',
        'Dropdown with DataList',
        'Transformer',
        'Native picker',
        'Native picker with suggestions',
    ];
    protected readonly modeVariants = [
        'HH:MM',
        'HH:MM AA', // TODO(v6): delete
        'HH:MM:SS',
        'HH:MM:SS AA', // TODO(v6): delete
        'HH:MM:SS.MSS',
        'HH:MM:SS.MSS AA', // TODO(v6): delete
        'MM:SS',
        'MM:SS.MSS',
        'SS.MSS',
    ] as const satisfies readonly MaskitoTimeMode[];
    protected readonly acceptVariants = [
        [],
        [12, 13, 14, 15, 16, 17, 18].map((x) => new TuiTime(x, 0)),
    ] as const satisfies ReadonlyArray<readonly TuiTime[]>;
    protected mode: MaskitoTimeMode = this.modeVariants[0];
    protected accept: readonly TuiTime[] = this.acceptVariants[0];
    protected prefix = '';
    protected postfix = '';
}
