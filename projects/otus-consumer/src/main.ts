import {
    ChangeDetectionStrategy,
    Component,
    inject,
    provideExperimentalZonelessChangeDetection,
    signal,
} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {FormControl, ReactiveFormsModule} from '@angular/forms';
import {bootstrapApplication} from '@angular/platform-browser';
import {OtusMotionDirective, OtusMotionService, provideOtusMotion} from '@otus-ui/core';
import {
    provideTaiga,
    TuiAppearance,
    TuiButton,
    TuiCheckbox,
    TuiInput,
    TuiLabel,
    TuiRoot,
    TuiTitle,
} from '@taiga-ui/core';
import {TuiBadge, TuiButtonLoading, TuiChip, TuiSwitch} from '@taiga-ui/kit';

import {CourseTabs} from './course-tabs';

@Component({
    selector: 'otus-consumer',
    imports: [
        ReactiveFormsModule,
        TuiRoot,
        TuiAppearance,
        TuiButton,
        TuiButtonLoading,
        TuiCheckbox,
        TuiInput,
        TuiLabel,
        TuiTitle,
        TuiBadge,
        TuiChip,
        TuiSwitch,
        CourseTabs,
        OtusMotionDirective,
    ],
    templateUrl: './main.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
class OtusConsumer {
    protected readonly motion = inject(OtusMotionService);
    protected readonly levels = ['minimal', 'medium', 'expressive', 'none'] as const;
    protected readonly schools = [
        'otus-university',
        'otus-tech',
        'otus-design',
        'otus-nature',
        'otus-business',
    ];
    protected readonly sizes = ['xs', 's', 'm', 'l', 'xl'] as const;
    protected readonly appearances = [
        'primary',
        'secondary',
        'secondary-grayscale',
        'outline',
        'outline-grayscale',
        'flat',
        'flat-grayscale',
        'accent',
        'primary-destructive',
        'primary-grayscale',
    ];
    protected readonly school = signal('otus-university');
    protected readonly darkControl = new FormControl(false, {nonNullable: true});
    protected readonly dark = toSignal(this.darkControl.valueChanges, {
        initialValue: false,
    });
    protected readonly size = signal<(typeof this.sizes)[number]>('l');
    protected readonly appearance = signal('primary');
    protected readonly disabledControl = new FormControl(false, {nonNullable: true});
    protected readonly disabled = toSignal(this.disabledControl.valueChanges, {
        initialValue: false,
    });
    protected readonly loadingControl = new FormControl(false, {nonNullable: true});
    protected readonly loading = toSignal(this.loadingControl.valueChanges, {
        initialValue: false,
    });
    protected readonly course = signal('Дизайн интерфейсов');
    protected readonly next = signal(false);

    protected advance(): void {
        if (!this.loading()) {
            this.next.update((value) => !value);
        }
    }
}

bootstrapApplication(OtusConsumer, {
    providers: [
        provideExperimentalZonelessChangeDetection(),
        provideTaiga({mode: 'light'}),
        provideOtusMotion({level: 'minimal'}),
    ],
});
