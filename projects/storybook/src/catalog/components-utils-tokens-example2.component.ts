// Generated from demo/src/pages/components/utils/tokens/examples/2/index.ts. Edit the demo source instead.
import {Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {WA_IS_ANDROID} from '@ng-web-apis/platform';
import {TuiLink} from '@taiga-ui/core';
@Component({
    imports: [RouterLink, TuiLink],
    templateUrl: './components-utils-tokens-example2.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly isAndroid = inject(WA_IS_ANDROID);
}
