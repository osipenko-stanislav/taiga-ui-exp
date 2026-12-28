// Generated from demo/src/pages/components/input-phone-international/examples/6/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {MaskitoPipe} from '@maskito/angular';
import {maskitoTransform} from '@maskito/core';
import {maskitoPhone} from '@maskito/phone';
import metadata from 'libphonenumber-js/max/metadata';
@Component({
    imports: [MaskitoPipe],
    template: 'Phone: {{ rawValue | maskito: mask }}',
    encapsulation,
    changeDetection,
    host: {'(click)': 'showUtilityPower()'},
})
export default class Example {
    protected rawValue = '12125552368';
    protected readonly mask = maskitoPhone({
        metadata,
        countryIsoCode: 'US',
    });
    protected showUtilityPower(): void {
        console.info(maskitoTransform(this.rawValue, this.mask));
    }
}
