import {OtusMotionDirective} from '@otus-ui/core';
import {
    afterRenderEffect,
    ChangeDetectionStrategy,
    Component,
    type ElementRef,
    input,
    signal,
    viewChild,
} from '@angular/core';
import {TuiButton} from '@taiga-ui/core';
import {TuiAccordion} from '@taiga-ui/kit';

@Component({
    selector: 'otus-process-example',
    imports: [TuiAccordion, OtusMotionDirective, TuiButton],
    templateUrl: './process.component.html',
    styleUrl: './process.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiProcessExample {
    private readonly track = viewChild<ElementRef<HTMLElement>>('track');

    public readonly currentIndex = input<number | null>(2);
    public readonly empty = input(false);
    public readonly endMarker = input<'none' | 'empty' | 'filled'>('empty');
    public readonly showSubtitle = input(true);
    public readonly withAccordion = input(false);
    protected readonly choice = signal(false);
    protected readonly steps = [
        'Анкета',
        'Контест',
        'Бизнес-игра',
        'Получение гранта',
        'Повышение гранта',
        'Подтверждение и поступление',
    ];

    constructor() {
        afterRenderEffect({
            mixedReadWrite: () => {
                const track = this.track()?.nativeElement;
                const index = this.currentIndex();
                const current =
                    index === null ? undefined : track?.querySelectorAll('li')[index];

                if (track && current && track.scrollWidth > track.clientWidth) {
                    track.scrollBy({
                        left:
                            current.getBoundingClientRect().left -
                            track.getBoundingClientRect().left,
                    });
                }
            },
        });
    }
}
