import {
    afterRenderEffect,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    inject,
    input,
    signal,
} from '@angular/core';

@Component({
    selector: 'tr[tuiFont]',
    templateUrl: './font.component.html',
    styleUrl: './font.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {'[attr.data-font]': 'tuiFont()'},
})
export class TuiFont {
    private readonly row = inject<ElementRef<HTMLTableRowElement>>(ElementRef);
    protected readonly metrics = signal<readonly string[]>([]);
    public readonly tuiFont = input.required<string>();

    constructor() {
        afterRenderEffect(() => {
            this.tuiFont();
            const style = getComputedStyle(this.row.nativeElement.cells[0]!);

            this.metrics.set([
                style.fontWeight,
                style.fontSize,
                style.lineHeight,
                style.letterSpacing,
            ]);
        });
    }
}
