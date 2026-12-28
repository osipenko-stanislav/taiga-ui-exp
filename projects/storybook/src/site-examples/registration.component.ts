import {OtusMotionDirective} from '@otus-ui/core';
import {NgTemplateOutlet} from '@angular/common';
import {ChangeDetectionStrategy, Component, input, signal} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {
    TuiButton,
    TuiCheckbox,
    TuiDialog,
    TuiInput,
    TuiLink,
    TuiTextfield,
} from '@taiga-ui/core';
import {TuiDataListWrapper, TuiSelect} from '@taiga-ui/kit';

@Component({
    selector: 'otus-site-registration',
    imports: [
        NgTemplateOutlet,
        ReactiveFormsModule,
        OtusMotionDirective,
        TuiButton,
        TuiCheckbox,
        TuiDataListWrapper,
        TuiDialog,
        TuiInput,
        TuiLink,
        TuiSelect,
        TuiTextfield,
    ],
    templateUrl: './registration.component.html',
    styleUrl: './registration.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiSiteRegistration {
    public readonly inDialog = input(false);
    protected readonly open = signal(false);
    protected readonly submitted = signal(false);
    protected readonly attempted = signal(false);
    protected readonly directions = [
        'Разработка',
        'Искусственный интеллект',
        'Бизнес и аналитика',
        'Дизайн',
    ];
    protected readonly form = new FormGroup({
        firstName: new FormControl('', [Validators.required, Validators.pattern(/\S/)]),
        lastName: new FormControl('', [Validators.required, Validators.pattern(/\S/)]),
        phone: new FormControl('', [
            Validators.required,
            Validators.pattern(/^\+?(?:[ ()-]*\d){7,15}$/),
        ]),
        email: new FormControl('', [Validators.required, Validators.email]),
        direction: new FormControl('', Validators.required),
        consent: new FormControl(false, Validators.requiredTrue),
        marketing: new FormControl(false),
    });

    protected openRegistration(): void {
        if (this.submitted()) {
            this.form.reset();
            this.attempted.set(false);
            this.submitted.set(false);
        }

        this.open.set(true);
    }

    protected addToCalendar(): void {
        window.open(
            'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
                encodeURIComponent('Регистрация на грантовый конкурс'),
            '_blank',
            'noopener,noreferrer',
        );
    }

    protected submit(): void {
        this.attempted.set(true);
        this.form.markAllAsTouched();
        this.submitted.set(this.form.valid);
    }
}
