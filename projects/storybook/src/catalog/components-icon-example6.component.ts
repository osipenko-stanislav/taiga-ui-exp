// Generated from demo/src/pages/components/icon/examples/6/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiIcon} from '@taiga-ui/core';
@Component({
    imports: [TuiIcon],
    templateUrl: './components-icon-example6.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly icon = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>')}`;
}
