// Generated from demo/src/pages/directives/dropdown-context/examples/2/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {Component, inject} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTable} from '@taiga-ui/addon-table';
import {TuiButton, TuiDataList, TuiDialogService, TuiDropdown} from '@taiga-ui/core';
import {TuiDataListDropdownManager} from '@taiga-ui/kit';
@Component({
    imports: [
        OtusMotionDirective,
        TuiButton,
        TuiDataList,
        TuiDataListDropdownManager,
        TuiDropdown,
        TuiTable,
    ],
    templateUrl: './directives-dropdown-context-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly dialogs = inject(TuiDialogService);
    protected openActionMenu: string | null = null;
    protected readonly actionItems = ['Edit', 'Download', 'Rename', 'Delete'];
    protected readonly menuItems = [
        {title: 'View', iconName: '@otus.outline.eye-lined'},
        {title: 'Copy', iconName: '@otus.outline.copy-01-lined'},
        {title: 'Delete', iconName: '@otus.outline.trash-01-lined'},
        {title: 'Move', iconName: '@otus.outline.folder-lined'},
    ] as const;
    protected readonly tableData = [
        {character: 'Ross Geller', actor: 'David Schwimmer'},
        {character: 'Chandler Bing', actor: 'Matthew Perry'},
        {character: 'Joey Tribbiani', actor: 'Matt LeBlanc'},
        {character: 'Phoebe Buffay', actor: 'Lisa Kudrow'},
        {character: 'Monica Geller', actor: 'Courteney Cox'},
        {character: 'Rachel Green', actor: 'Jennifer Aniston'},
    ] as const;
    protected readonly tableColumns = ['character', 'actor', 'actions'];
    protected readonly moreOptions = ['Option 1', 'Option 2', 'Option 3'];
    protected isActionMenuOpen(rowId: string): boolean {
        return this.openActionMenu === rowId;
    }
    protected onActionMenuOpenChange(open: boolean, rowId: string): void {
        this.openActionMenu = open ? rowId : null;
    }
    protected closeActionMenu(): void {
        this.openActionMenu = null;
    }
    protected printToConsole(action: string, contextInfo: unknown): void {
        this.dialogs.open(`[${action}]: ${JSON.stringify(contextInfo)}`).subscribe();
    }
}
