import {
    ChangeDetectionStrategy,
    Component,
    inject,
    provideExperimentalZonelessChangeDetection,
    signal,
} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {OtusMotionDirective, OtusMotionService, provideOtusMotion} from '@otus-ui/core';
import {provideTaiga, TuiButton, TuiRoot} from '@taiga-ui/core';
import {TuiButtonLoading} from '@taiga-ui/kit';

import {CourseTabs} from './course-tabs';

@Component({
    selector: 'otus-consumer',
    imports: [TuiRoot, TuiButton, TuiButtonLoading, CourseTabs, OtusMotionDirective],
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
    protected readonly dark = signal(false);
    protected readonly size = signal<(typeof this.sizes)[number]>('l');
    protected readonly appearance = signal('primary');
    protected readonly disabled = signal(false);
    protected readonly loading = signal(false);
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
