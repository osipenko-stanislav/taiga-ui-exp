import {
    Directive,
    effect,
    inject,
    input,
    type Type,
    ViewContainerRef,
} from '@angular/core';

@Directive({selector: '[tuiExampleHost]'})
export class TuiExampleHost {
    readonly tuiExampleHost = input<Type<unknown> | null>(null);
    readonly tuiExampleHostInputs = input<Record<string, unknown>>({});
    private readonly viewContainerRef = inject(ViewContainerRef);
    private readonly reservedInputs = new Set([
        'pageTitle',
        'pageDescription',
        'figmaUrl',
        'related',
        'sections',
    ]);

    constructor() {
        effect(() => {
            const example = this.tuiExampleHost();

            if (!example) return;
            this.viewContainerRef.clear();
            const componentRef = this.viewContainerRef.createComponent(example);
            const inputs = Object.fromEntries(
                Object.entries(this.tuiExampleHostInputs()).filter(
                    ([name]) => !this.reservedInputs.has(name),
                ),
            );

            Object.assign(componentRef.instance as object, inputs);
            componentRef.changeDetectorRef.detectChanges();
        });
    }
}
