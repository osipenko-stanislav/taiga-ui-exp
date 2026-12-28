import {OtusMotionDirective} from '@otus-ui/core';
import {NgTemplateOutlet} from '@angular/common';
import {ChangeDetectionStrategy, Component, input, signal} from '@angular/core';
import {TuiButton, TuiCarousel, TuiLink} from '@taiga-ui/core';
import {TuiSkeleton} from '@taiga-ui/kit';

@Component({
    selector: 'otus-promo-example',
    imports: [
        NgTemplateOutlet,
        OtusMotionDirective,
        TuiButton,
        TuiCarousel,
        TuiLink,
        TuiSkeleton,
    ],
    templateUrl: './promo.component.html',
    styleUrl: './promo.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiPromoExample {
    public readonly variant = input<
        | 'figma'
        | 'single'
        | 'double'
        | 'block'
        | 'stretch'
        | 'carousel'
        | 'loading'
        | 'bento'
    >('double');
    public readonly withAction = input(true);
    protected readonly index = signal(0);
    protected readonly dismissed = signal(false);
    protected readonly slides = [
        {
            title: 'Конкурс грантов открыт',
            text: 'Практическое обучение для лидеров, которые хотят быстро ввести ИИ в личные и рабочие процессы',
            image: 'assets/images/illustration.jpg',
        },
        {
            title: 'Образовательные программы',
            text: 'Узнайте больше о программах Центрального университета',
            image: 'assets/images/road-illustration.jpg',
        },
    ];

    protected selectPrevious(): void {
        this.index.update(
            (index) => (index - 1 + this.slides.length) % this.slides.length,
        );
    }

    protected selectNext(): void {
        this.index.update((index) => (index + 1) % this.slides.length);
    }
}
