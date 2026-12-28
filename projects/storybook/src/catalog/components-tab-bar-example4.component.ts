// Generated from demo/src/pages/components/tab-bar/examples/4/index.ts. Edit the demo source instead.
import {OtusMotionDirective} from '@otus-ui/core';
import {AsyncPipe} from '@angular/common';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiTabBar} from '@taiga-ui/addon-mobile';
import {TuiButton} from '@taiga-ui/core';
import {map, startWith, Subject, switchMap, timer} from 'rxjs';
@Component({
    imports: [AsyncPipe, OtusMotionDirective, TuiButton, TuiTabBar],
    templateUrl: './components-tab-bar-example4.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly load$ = new Subject<void>();
    protected readonly items$ = this.load$.pipe(
        startWith(null),
        switchMap(() =>
            timer(3000).pipe(
                map(() => [
                    {
                        text: 'Favorites',
                        icon: '@otus.outline.heart-lined',
                    },
                    {
                        text: 'Calls',
                        icon: '@otus.outline.phone-lined',
                    },
                    {
                        text: 'Profile',
                        icon: '@otus.outline.user-01-lined',
                    },
                    {
                        text: 'Settings and configuration',
                        icon: '@otus.outline.settings-01-lined',
                    },
                ]),
                startWith([]),
            ),
        ),
    );
}
