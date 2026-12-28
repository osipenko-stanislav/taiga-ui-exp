// Generated from demo/src/pages/components/thumbnail-card/examples/1/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiThumbnailCard} from '@taiga-ui/addon-commerce';
@Component({
    imports: [TuiThumbnailCard],
    templateUrl: './components-thumbnail-card-example1.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly sizes = ['xs', 's', 'm', 'l'] as const;
}
