// Generated from demo/src/pages/components/loader/examples/3/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiLoader, tuiLoaderOptionsProvider} from '@taiga-ui/core';
@Component({
    imports: [TuiLoader],
    templateUrl: './components-loader-example3.component.html',
    encapsulation,
    changeDetection,
    providers: [
        tuiLoaderOptionsProvider({
            size: 'l',
            inheritColor: false,
            overlay: true,
        }),
    ],
})
export default class Example {}
