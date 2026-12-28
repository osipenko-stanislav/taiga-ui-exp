// Generated from demo/src/pages/components/avatar/examples/3/index.ts. Edit the demo source instead.
import {UpperCasePipe} from '@angular/common';
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiAvatar} from '@taiga-ui/kit';
@Component({
    imports: [TuiAvatar, UpperCasePipe],
    templateUrl: './components-avatar-example3.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly sizes = ['xxl', 'xl', 'l', 'm', 's', 'xs'] as const;
    protected readonly names = ['Jason Statham', 'Silvester Stallone', 'Jackie Chan'];
}
