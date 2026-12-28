// Generated from demo/src/pages/components/like/examples/2/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiLike, tuiLikeOptionsProvider} from '@taiga-ui/kit';
@Component({
    imports: [TuiLike],
    templateUrl: './components-like-example2.component.html',
    styles: ':host { display: flex; gap: 1rem; align-items: center; }',
    encapsulation,
    changeDetection,
    providers: [
        tuiLikeOptionsProvider({
            icons: {
                unchecked: '@otus.outline.star-01-lined',
                checked: '@otus.flat.star-01-filled',
            },
        }),
    ],
})
export default class Example {}
