import {AsyncPipe} from '@angular/common';
import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {ChangeDetectionStrategy} from '@angular/core';
import {type TuiSizeL} from '@taiga-ui/core';
import {TuiFiles, tuiFilesAccepted} from '@taiga-ui/kit';
import {map} from 'rxjs';
@Component({
    imports: [AsyncPipe, ReactiveFormsModule, TuiFiles],
    templateUrl: './components-input-files-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected readonly examples = [
        'Single',
        'Multiple',
        'Standalone',
        'With button',
        'Custom content',
        'Camera capture',
        'Model',
        'Accept',
    ];
    @Input() protected multiple = true;
    @Input() protected showSize = true;
    @Input() protected showDelete: boolean | 'always' = true;
    @Input() protected expanded = false;
    @Input() protected maxFilesCount = 3;
    @Input() protected accept = '';
    protected acceptVariants = ['image/*', 'application/pdf', 'image/*,application/pdf'];
    protected readonly showDeleteVariants = [true, false, 'always'];
    protected readonly maxFileSizeVariants = [
        100,
        512000,
        30 * 1000 * 1000,
        2.2 * 1000 * 1000,
    ];
    protected rejected: readonly File[] = [];
    @Input() protected maxFileSize = this.maxFileSizeVariants[2]!;
    protected readonly sizeVariants: readonly TuiSizeL[] = ['m', 'l'];
    @Input() protected size = this.sizeVariants[0]!;
    protected readonly control = new FormControl<File[] | null>(null);
    protected readonly files$ = this.control.valueChanges.pipe(
        map(() => tuiFilesAccepted(this.control)),
    );
    protected removeFile(file: File): void {
        this.rejected = this.rejected.filter((current) => current !== file);
        this.control.setValue(
            this.control.value?.filter((current) => current !== file) || null,
        );
    }
    protected updateRejected(rejected: readonly File[]): void {
        this.rejected = rejected;
    }
    protected multipleChange(multiple: boolean): void {
        this.rejected = [];
        this.control.setValue(null);
        this.multiple = multiple;
    }
    @Input() invalid = false;
    @Input() set disabled(value: boolean) {
        if (value) this.control.disable();
        else this.control.enable();
    }
}
