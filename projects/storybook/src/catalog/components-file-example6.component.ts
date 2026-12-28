// Generated from demo/src/pages/components/file/examples/6/index.ts. Edit the demo source instead.
import {Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiButtonX, TuiIcon, TuiTitle} from '@taiga-ui/core';
import {TuiFile, TuiFilePipe} from '@taiga-ui/experimental';
@Component({
    imports: [FormsModule, TuiButtonX, TuiFile, TuiFilePipe, TuiIcon, TuiTitle],
    templateUrl: './components-file-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly files = signal<readonly File[]>([]);
    protected select(files: FileList | null): void {
        this.files.set(Array.from(files || []));
    }
    protected remove(file: File): void {
        this.files.update((files) => files.filter((f) => f !== file));
    }
}
