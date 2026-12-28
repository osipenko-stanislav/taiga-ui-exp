// Generated from demo/src/pages/components/loader/index.ts. Edit the demo source instead.
import {Component, viewChild} from '@angular/core';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiLoader, type TuiSizeXS, type TuiSizeXXL} from '@taiga-ui/core';
import {type PolymorpheusContent} from '@taiga-ui/polymorpheus';
@Component({
    imports: [TuiDemo, TuiLoader],
    templateUrl: './components-loader-apipreview.component.html',
    changeDetection,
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
    protected loading = true;
    protected inheritColor = false;
    protected overlay = false;
    protected readonly sizeVariants: ReadonlyArray<TuiSizeXS | TuiSizeXXL> = [
        'xs',
        's',
        'm',
        'l',
        'xl',
        'xxl',
    ];
    protected size = this.sizeVariants[2]!;
    protected selectedTemplate = '';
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
