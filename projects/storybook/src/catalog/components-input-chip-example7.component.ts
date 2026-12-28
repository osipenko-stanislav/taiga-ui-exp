// Generated from demo/src/pages/components/input-chip/examples/7/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiInputChip} from '@taiga-ui/kit';
@Component({
    imports: [FormsModule, TuiInputChip],
    templateUrl: './components-input-chip-example7.component.html',
    encapsulation,
    changeDetection,
    host: {dir: 'rtl'},
})
export default class Example {
    protected value = [
        'حبيبي',
        'صباح الخير',
        'من فضلك',
        'شكرا',
        'أنا آسف',
        'تصبح على خير',
    ];
}
