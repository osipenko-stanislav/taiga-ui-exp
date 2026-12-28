import {ChangeDetectionStrategy, Component} from '@angular/core';
import {OtusMotionDirective} from '@otus-ui/core';
import {TuiTabs} from '@taiga-ui/kit';

@Component({
    selector: 'otus-course-tabs',
    imports: [TuiTabs, OtusMotionDirective],
    templateUrl: './course-tabs.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseTabs {}
