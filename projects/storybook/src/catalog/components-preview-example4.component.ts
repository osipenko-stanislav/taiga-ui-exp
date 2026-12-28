// Generated from demo/src/pages/components/preview/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {AsyncPipe} from '@angular/common';
import {Component, inject, type TemplateRef, viewChild} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {tuiIsPresent} from '@taiga-ui/cdk';
import {TuiButton, type TuiDialogContext, TuiIcon, TuiLoader} from '@taiga-ui/core';
import {TuiPreview, TuiPreviewDialogService} from '@taiga-ui/kit';
import {
    BehaviorSubject,
    filter,
    map,
    type Observable,
    of,
    startWith,
    switchMap,
    timer,
} from 'rxjs';
@Component({
    imports: [AsyncPipe, OtusMotionDirective, TuiButton, TuiIcon, TuiLoader, TuiPreview],
    templateUrl: './components-preview-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    private readonly previewDialogService = inject(TuiPreviewDialogService);
    protected readonly preview = viewChild<TemplateRef<TuiDialogContext>>('preview');
    protected readonly items = [
        {
            title: 'some table.xlsx',
            hasPreview: false,
        },
        {
            title: 'Content #2',
            hasPreview: true,
        },
    ];
    protected readonly index$$ = new BehaviorSubject(0);
    protected readonly item$ = this.index$$.pipe(
        map((index) => this.items[index]),
        filter(tuiIsPresent),
    );
    protected readonly title$ = this.item$.pipe(map((item) => item.title));
    protected readonly contentUnavailable$ = this.item$.pipe(
        map((item) => !item.hasPreview),
    );
    protected readonly imageSrc$ = this.item$.pipe(
        switchMap((item) =>
            item.hasPreview ? this.emulateBackendRequest().pipe(startWith('')) : of(null),
        ),
    );
    protected readonly loading$ = this.imageSrc$.pipe(map((src) => src === ''));
    protected show(): void {
        this.previewDialogService.open(this.preview() || '').subscribe();
    }
    protected download(): void {
        console.info('downloading...');
    }
    protected emulateBackendRequest(): Observable<string> {
        return timer(1500).pipe(
            map(() => 'https://ng-web-apis.github.io/dist/assets/images/web-api.svg'),
        );
    }
}
