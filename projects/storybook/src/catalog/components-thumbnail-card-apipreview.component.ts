import {Input} from '@angular/core';
import {Component, inject} from '@angular/core';
import {ChangeDetectionStrategy} from '@angular/core';
import {
    TUI_PAYMENT_SYSTEM_ICONS,
    type TuiPaymentSystem,
    TuiThumbnailCard,
} from '@taiga-ui/addon-commerce';
import {type TuiSizeL, type TuiSizeXS, TuiTitle} from '@taiga-ui/core';
@Component({
    imports: [TuiThumbnailCard, TuiTitle],
    templateUrl: './components-thumbnail-card-apipreview.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Example {
    protected readonly examples = [
        'Sizes',
        'A cool one',
        'Backgrounds',
        'External colored icon',
        'Textfield',
        'Options',
    ];
    protected readonly paymentSystemVariants = Object.keys(
        inject(TUI_PAYMENT_SYSTEM_ICONS),
    ) as readonly TuiPaymentSystem[];
    protected readonly sizeVariants: ReadonlyArray<TuiSizeL | TuiSizeXS> = [
        'l',
        'm',
        's',
        'xs',
    ];
    @Input() protected size = this.sizeVariants[0]!;
    protected paymentSystem = this.paymentSystemVariants[0]!;
    @Input() protected contentProjection = '1234';
    @Input() protected background =
        '#2b9aff linear-gradient(110deg, transparent 70%, #0780ff 71%, #db028b 100%)';
    @Input() iconEnd = '';
    @Input() iconStart = '';
}
