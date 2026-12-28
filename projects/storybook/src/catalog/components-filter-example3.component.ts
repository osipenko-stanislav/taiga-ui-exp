// Generated from demo/src/pages/components/filter/examples/3/index.ts. Edit the demo source instead.
import {JsonPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon} from '@taiga-ui/core';
import {TuiFilter} from '@taiga-ui/kit';
const getIcon: Record<string, string> = {
    Calendar: '@otus.outline.calendar-lined',
    Favorite: '@otus.outline.star-01-lined',
    Messages: '@otus.outline.message-square-01-lined',
    FAQ: '@otus.outline.help-circle-lined',
    Settings: '@otus.outline.settings-01-lined',
};
@Component({
    imports: [JsonPipe, ReactiveFormsModule, TuiFilter, TuiIcon],
    templateUrl: './components-filter-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected items = ['Calendar', 'Favorite', 'Messages', 'FAQ', 'Settings'];
    protected form = new FormGroup({filters: new FormControl<string[]>([])});
    protected getItemIcon(title: string): string {
        return getIcon[title] ?? '';
    }
}
