// Generated from demo/src/pages/components/search-bar/examples/3/index.ts. Edit the demo source instead.
import {Component, inject, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiSearchBar} from '@taiga-ui/addon-mobile';
import {TuiButtonX, TuiNotificationService} from '@taiga-ui/core';
@Component({
    imports: [FormsModule, TuiButtonX, TuiSearchBar],
    templateUrl: './components-search-bar-example3.component.html',
    encapsulation,
    changeDetection,
    host: {'[attr.data-platform]': '"ios"'},
})
export default class Example {
    private readonly alert = inject(TuiNotificationService);
    protected readonly query = signal<string | null>('');
    protected onSubmit(): void {
        this.alert.open(`Searching for ${this.query()}`).subscribe();
    }
}
