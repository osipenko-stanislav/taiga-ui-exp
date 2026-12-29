import {RouterLink} from '@angular/router';
import {TuiLink} from '@taiga-ui/core';
import {Input} from '@angular/core';
import {Component} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {DemoRoute} from '../example/compat';
import {TuiHint} from '@taiga-ui/core';
import {TuiBadge} from '@taiga-ui/kit';
@Component({
    imports: [RouterLink, TuiLink, TuiBadge, TuiHint],
    templateUrl: './directives-hint-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class PageComponent {
    protected readonly examples = ['Basic', 'Customizing', 'Nested', 'Auto', 'Form'];
    @Input() protected showDelay = 500;
    @Input() protected hideDelay = 200;
    protected readonly routes = DemoRoute;
}
