// Generated from demo/src/pages/components/like/examples/4/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiLike} from '@taiga-ui/kit';
@Component({
    imports: [TuiLike],
    templateUrl: './components-like-example4.component.html',
    styles: ':host { display: flex; gap: 1rem; align-items: center; }',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly appearances = ['negative', 'positive', 'warning', 'flat'] as const;
}
