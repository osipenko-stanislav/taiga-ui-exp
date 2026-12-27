import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {TuiButton, TuiRoot} from '@taiga-ui/core';

import {provideOtusUi} from '@otus-ui/core';

@Component({
    selector: 'otus-consumer',
    imports: [TuiRoot, TuiButton],
    template: `
        <tui-root>
            <main>
                <h1>OTUS UI</h1>
                <button tuiButton type="button">Taiga component with OTUS runtime</button>
            </main>
        </tui-root>
    `,
})
class OtusConsumer {}

bootstrapApplication(OtusConsumer, {
    providers: [provideOtusUi({motion: 'minimal'})],
}).catch(() => undefined);
