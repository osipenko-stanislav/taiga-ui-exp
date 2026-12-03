import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {TuiAccordion, TuiSkeleton} from '@taiga-ui/kit';

@Component({
    selector: 'otus-site-section-accordion-example',
    imports: [TuiAccordion, TuiSkeleton],
    templateUrl: './section-accordion.component.html',
    styleUrl: './section-accordion.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiSiteSectionAccordionExample {
    public readonly size = input<'s' | 'm' | 'l'>('m');
    public readonly expanded = input(true);
    public readonly loading = input(false);
}
