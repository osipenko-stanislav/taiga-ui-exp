// Generated from demo/src/pages/components/slides/index.ts. Edit the demo source instead.
import {ViewportScroller} from '@angular/common';
import {Component, inject, ViewEncapsulation} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {Router, Scroll} from '@angular/router';
import {changeDetection} from '../example/compat';
import {DemoRoute} from '../example/compat';
import {TuiDemo} from '../example/demo-utils';
import {TuiTextfield} from '@taiga-ui/core';
import {TuiInputNumber} from '@taiga-ui/kit';
import {TuiSlides} from '@taiga-ui/layout';
import {filter, map} from 'rxjs';
import {Home} from '../example/helpers/slides-3/home';
import {Notifications} from '../example/helpers/slides-3/notifications';
import {Settings} from '../example/helpers/slides-3/settings';
@Component({
    imports: [
        FormsModule,
        ReactiveFormsModule,
        TuiDemo,
        TuiInputNumber,
        TuiSlides,
        TuiTextfield,
    ],
    templateUrl: './components-slides-apipreview.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection,
    host: {class: 'tui-slides'},
})
export default class Page {
    protected readonly routes = DemoRoute;
    protected readonly examples = ['Crossfade', 'Stepper', 'Routing', 'Dialog'];
    protected readonly directions = [-1, 0, 1];
    protected direction = 0;
    protected current = 0;
    constructor() {
        const scroller = inject(ViewportScroller);
        const router = inject(Router);
        const route = router.config.find(
            ({path}) => path === this.routes.Slides.replace('/', ''),
        );
        const length = route?.children?.length ?? 0;
        router.events
            .pipe(
                filter((event) => event instanceof Scroll),
                map(() => scroller.getScrollPosition()),
                takeUntilDestroyed(),
            )
            .subscribe((position) => {
                setTimeout(() => scroller.scrollToPosition(position));
            });
        if (length > 1) {
            return;
        }
        route?.children?.unshift({path: '1', component: Home});
        route?.children?.unshift({path: '2', component: Notifications});
        route?.children?.unshift({path: '3', component: Settings});
        router.resetConfig(router.config);
    }
}
