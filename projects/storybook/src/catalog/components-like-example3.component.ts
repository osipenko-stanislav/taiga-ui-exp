// Generated from demo/src/pages/components/like/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiLike, tuiLikeOptionsProvider} from '@taiga-ui/kit';
@Component({
    imports: [TuiLike],
    templateUrl: './components-like-example3.component.html',
    styles: ':host { display: flex; gap: 1rem; align-items: center; }',
    encapsulation,
    changeDetection,
    providers: [
        tuiLikeOptionsProvider({
            icons: {
                unchecked:
                    'https://raw.githubusercontent.com/MarsiBarsi/readme-icons/main/github.svg',
                checked: '/assets/icons/github.svg',
            },
        }),
    ],
})
export default class Example {}
