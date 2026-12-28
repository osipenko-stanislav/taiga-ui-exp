// Generated from demo/src/pages/components/tabs/examples/3/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiIsString} from '@taiga-ui/cdk';
import {TuiDataList, TuiDropdown, TuiIcon} from '@taiga-ui/core';
import {TuiChevron, TuiDataListDropdownManager, TuiTabs} from '@taiga-ui/kit';
@Component({
    imports: [
        TuiChevron,
        TuiDataList,
        TuiDataListDropdownManager,
        TuiDropdown,
        TuiIcon,
        TuiTabs,
    ],
    templateUrl: './components-tabs-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly collaborators = ['Carol Cleveland', 'Neil Innes'];
    protected readonly tabs = [
        this.collaborators,
        ...inject<readonly string[]>('Pythons' as any),
    ];
    protected activeElement = String(this.collaborators[0]);
    protected get activeItemIndex(): number {
        return this.collaborators.includes(this.activeElement)
            ? this.tabs.indexOf(this.collaborators)
            : this.tabs.indexOf(this.activeElement);
    }
    protected stop(event: Event): void {
        // We need to stop tab custom event so parent component does not think its active
        event.stopPropagation();
    }
    protected onClick(activeElement: string): void {
        this.activeElement = activeElement;
    }
    protected isString(tab: unknown): tab is string {
        return tuiIsString(tab);
    }
}
