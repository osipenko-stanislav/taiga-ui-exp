import {Directive, effect, inject, input, type Type, ViewContainerRef} from '@angular/core';

@Directive({selector: '[tuiExampleHost]'})
export class TuiExampleHost {
    readonly tuiExampleHost = input<Type<unknown> | null>(null);
    readonly tuiExampleHostInputs = input<Record<string, unknown>>({});
    private readonly viewContainerRef = inject(ViewContainerRef);

    constructor() {
        effect(() => {
            const example = this.tuiExampleHost();

            if (!example) return;
            this.viewContainerRef.clear();
            const componentRef = this.viewContainerRef.createComponent(example);

            Object.assign(componentRef.instance as object, this.tuiExampleHostInputs());
            componentRef.changeDetectorRef.detectChanges();
        });
    }
}
