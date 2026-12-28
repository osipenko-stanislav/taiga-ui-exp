// Generated from demo/src/pages/components/avatar/examples/5/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAvatar, tuiAvatarOptionsProvider} from '@taiga-ui/kit';
@Component({
    imports: [TuiAvatar],
    templateUrl: './components-avatar-example5.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiAvatarOptionsProvider({size: 'l', appearance: 'secondary', round: false}),
    ],
})
export default class Example {}
