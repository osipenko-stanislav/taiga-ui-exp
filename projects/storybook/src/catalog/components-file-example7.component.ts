// Generated from demo/src/pages/components/file/examples/7/index.ts. Edit the demo source instead.
import {Component, inject, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAnimated} from '@taiga-ui/cdk';
import {TuiButtonX, TuiIcon, TuiTitle} from '@taiga-ui/core';
import {TuiFile} from '@taiga-ui/experimental';
import {TUI_FILE_OPTIONS, TuiFiles} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiAnimated, TuiButtonX, TuiFile, TuiFiles, TuiIcon, TuiTitle],
    templateUrl: './components-file-example7.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly formatSize = inject(TUI_FILE_OPTIONS).formatSize;
    protected readonly files = signal<readonly File[]>([]);
    protected remove(file: File): void {
        this.files.update((files) => files.filter((f) => f !== file));
    }
}
