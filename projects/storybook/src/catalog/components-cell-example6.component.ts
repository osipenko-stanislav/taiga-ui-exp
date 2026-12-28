// Generated from demo/src/pages/components/cell/examples/6/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButton, TuiCell, TuiDropdown, TuiGroup, TuiTitle} from '@taiga-ui/core';
import {TuiDataListWrapper} from '@taiga-ui/kit';
@Component({
    imports: [
        OtusMotionDirective,
        TuiButton,
        TuiCell,
        TuiDataListWrapper,
        TuiDropdown,
        TuiGroup,
        TuiTitle,
    ],
    templateUrl: './components-cell-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items = [
        {
            icon: '@otus.outline.phone-lined',
            toString: () => 'Call now',
        },
        {
            icon: '@otus.outline.star-01-lined',
            toString: () => 'Add to favorites',
        },
        {
            icon: '@otus.outline.trash-01-lined',
            toString: () => 'Remove item',
        },
    ];
}
