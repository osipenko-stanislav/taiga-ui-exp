// Generated from demo/src/pages/components/input-files/examples/7/index.ts. Edit the demo source instead.
import {AsyncPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiFiles} from '@taiga-ui/kit';
@Component({
    imports: [AsyncPipe, FormsModule, TuiFiles],
    templateUrl: './components-input-files-example7.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected files: File[] = [];
    protected rejected: File[] = [];
    protected onRemove(remove: File): void {
        this.files = this.files.filter((file) => file !== remove);
        this.rejected = this.rejected.filter((file) => file !== remove);
    }
    protected onChange(files: File[]): void {
        this.files = files.filter((file) => !this.rejected.includes(file));
    }
    protected onReject(rejected: File[]): void {
        this.rejected = rejected;
    }
}
