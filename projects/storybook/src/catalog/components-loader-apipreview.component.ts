import {RouterLink} from '@angular/router';
import {TuiLink} from '@taiga-ui/core';
import {Input} from '@angular/core';
import {Component, viewChild} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {DemoRoute} from '../example/compat';
import {TuiLoader, type TuiSizeXS, type TuiSizeXXL} from '@taiga-ui/core';
import {type PolymorpheusContent} from '@taiga-ui/polymorpheus';
@Component({
    imports: [RouterLink, TuiLink, TuiLoader],
    templateUrl: './components-loader-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Page {
    protected readonly textTemplate = viewChild<PolymorpheusContent>('textTemplate');
    protected readonly routes = DemoRoute;
    protected readonly examples = [
        'With inherited background color',
        'With content overlay',
        'Options',
        'Custom stroke width',
        'Custom size',
    ];
    @Input() protected loading = true;
    @Input() protected inheritColor = false;
    @Input() protected overlay = false;
    protected readonly sizeVariants: ReadonlyArray<TuiSizeXS | TuiSizeXXL> = [
        'xs',
        's',
        'm',
        'l',
        'xl',
        'xxl',
    ];
    @Input() protected size = this.sizeVariants[2]!;
    @Input() protected selectedTemplate = '';
    protected readonly textVariants = ['', 'template', 'string'];
    protected get template(): PolymorpheusContent {
        switch (this.selectedTemplate) {
            case 'string': {
                return 'string';
            }
            case 'template': {
                return this.textTemplate() || '';
            }
            default: {
                return '';
            }
        }
    }
}
