// Generated from demo/src/pages/components/data-list/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {
    TuiButton,
    TuiDataList,
    TuiDialogService,
    TuiDropdown,
    type TuiSizeL,
    type TuiSizeS,
} from '@taiga-ui/core';
import {TuiDataListDropdownManager} from '@taiga-ui/kit';
@Component({
    imports: [
        OtusMotionDirective,
        TuiButton,
        TuiDataList,
        TuiDataListDropdownManager,
        TuiDropdown,
    ],
    templateUrl: './components-data-list-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly dialogs = inject(TuiDialogService);
    protected dropdownOpen = false;
    protected size: TuiSizeL | TuiSizeS = 's';
    protected readonly burgers = [
        'Classic',
        'Cheeseburger',
        'Royal Cheeseburger Quarterpounder',
    ];
    protected readonly drinks = ['Cola', 'Tea', 'Coffee', 'Slurm'];
    protected open = false;
    protected selectOption(item: string): void {
        this.dropdownOpen = false;
        this.dialogs.open(`You selected ${item}`).subscribe();
    }
}
