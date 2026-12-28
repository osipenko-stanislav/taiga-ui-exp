import {Directive, inject} from '@angular/core';
import {maskitoParseNumber, maskitoStringifyNumber} from '@maskito/kit';
import {tuiProvide, TuiValueTransformer} from '@taiga-ui/cdk';
import {TuiNumberMask} from '@taiga-ui/kit';

export type ControlValue = {significand: bigint; exp: number} | null;

@Directive({
    selector: '[tuiInputNumber][bigintWithDecimal]',
    providers: [tuiProvide(TuiValueTransformer, BigIntWithDecimal)],
})
export class BigIntWithDecimal extends TuiValueTransformer<string, ControlValue> {
    private readonly mask = inject(TuiNumberMask);

    toControlValue(value: string | null): ControlValue {
        const params = this.mask.params();
        const significand = maskitoParseNumber(
            value?.replaceAll(params.decimalSeparator, '') ?? '',
            {
                ...params,
                bigint: true,
            },
        );

        return significand === null
            ? null
            : {
                  significand,
                  exp: value?.includes(params.decimalSeparator)
                      ? -Array.from(value.replace(params.postfix, ''))
                            .reverse()
                            .indexOf(params.decimalSeparator)
                      : 0,
              };
    }

    fromControlValue(value: ControlValue): string {
        if (!value) return '';
        const params = this.mask.params();
        const integer = maskitoStringifyNumber(
            BigInt(String(value.significand).slice(0, value.exp || Infinity)),
            {...params, postfix: '', maximumFractionDigits: 0},
        );
        const decimal = value.exp
            ? String(value.significand)
                  .padStart(Math.abs(value.exp), '0')
                  .slice(value.exp)
            : '';

        return `${integer}${decimal && params.decimalSeparator + decimal}${params.postfix}`;
    }
}
