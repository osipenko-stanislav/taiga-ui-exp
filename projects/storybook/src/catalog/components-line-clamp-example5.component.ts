// Generated from demo/src/pages/components/line-clamp/examples/5/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiHint} from '@taiga-ui/core';
import {TuiLineClamp} from '@taiga-ui/kit';
interface User {
    email: string;
    firstName: string;
    id: string;
    lastName: string;
}
@Component({
    imports: [TuiHint, TuiLineClamp],
    templateUrl: './components-line-clamp-example5.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly user: User = {
        id: '5a006cb3-2b69-4b23',
        email: 'extremely.long.information@example.com',
        firstName: 'John',
        lastName: 'Doe',
    };
}
