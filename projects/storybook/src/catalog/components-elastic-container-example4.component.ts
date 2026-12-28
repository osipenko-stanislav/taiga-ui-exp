// Generated from demo/src/pages/components/elastic-container/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiArrayRemove} from '@taiga-ui/cdk';
import {TuiButton, TuiExpand, TuiInput} from '@taiga-ui/core';
import {TuiChevron} from '@taiga-ui/kit';
import {TuiElasticContainer} from '@taiga-ui/layout';
@Component({
    imports: [
        FormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiChevron,
        TuiElasticContainer,
        TuiExpand,
        TuiInput,
    ],
    templateUrl: './components-elastic-container-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected items = [
        {
            expanded: false,
            value: 'Test 1',
        },
        {
            expanded: false,
            value: 'Test 2',
        },
    ];
    protected add(): void {
        this.items = this.items.concat({expanded: false, value: 'New value'});
    }
    protected remove(index: number): void {
        this.items = tuiArrayRemove(this.items, index);
    }
}
