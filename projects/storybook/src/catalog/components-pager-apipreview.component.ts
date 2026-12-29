import {Input} from '@angular/core';
import {Component, type TemplateRef, viewChild} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {TuiIcon, type TuiSizeS} from '@taiga-ui/core';
import {TuiPager} from '@taiga-ui/kit';
@Component({
    imports: [TuiIcon, TuiPager],
    templateUrl: './components-pager-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly templateRef = viewChild<TemplateRef<unknown>>('templateRef');
    protected readonly examples = ['Basic', 'Icons', 'Dynamic width'];
    @Input() protected index = 0;
    @Input() protected max = 6;
    protected sizes: TuiSizeS[] = ['m', 's'];
    @Input() protected size = this.sizes[0]!;
    protected countVariants = [10, 15, 1, 2, 3, 4, 5, 6, 8, 100];
    @Input() protected count = this.countVariants[0]!;
    protected templateVariants = ['', 'Template'];
    @Input() protected selectedTemplate = this.templateVariants[0]!;
    protected get valueContent(): TemplateRef<unknown> | undefined {
        const template = this.templateRef();
        return template && this.selectedTemplate ? template : undefined;
    }
}
