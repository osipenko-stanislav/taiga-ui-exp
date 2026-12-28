// Generated from demo/src/pages/components/input-files/examples/1/index.ts. Edit the demo source instead.
import {AsyncPipe} from '@angular/common';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {type TuiFileLike, TuiFiles} from '@taiga-ui/kit';
import {finalize, map, type Observable, of, Subject, switchMap, timer} from 'rxjs';
@Component({
    imports: [AsyncPipe, ReactiveFormsModule, TuiFiles],
    templateUrl: './components-input-files-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly control = new FormControl<TuiFileLike | null>(
        null,
        Validators.required,
    );
    protected readonly failedFiles$ = new Subject<TuiFileLike | null>();
    protected readonly loadingFiles$ = new Subject<TuiFileLike | null>();
    protected readonly loadedFiles$ = this.control.valueChanges.pipe(
        switchMap((file) => this.processFile(file)),
    );
    protected removeFile(): void {
        this.control.setValue(null);
    }
    protected processFile(file: TuiFileLike | null): Observable<TuiFileLike | null> {
        this.failedFiles$.next(null);
        if (this.control.invalid || !file) {
            return of(null);
        }
        this.loadingFiles$.next(file);
        return timer(1000).pipe(
            map(() => {
                if (Math.random() > 0.5) {
                    return file;
                }
                this.failedFiles$.next(file);
                return null;
            }),
            finalize(() => this.loadingFiles$.next(null)),
        );
    }
}
