import {ChangeDetectionStrategy, ViewEncapsulation} from '@angular/core';

export const changeDetection = ChangeDetectionStrategy.OnPush;
export const encapsulation = ViewEncapsulation.None;

/** Route placeholders used by Taiga examples that link to sibling demos. */
export const DemoRoute = new Proxy(
    {} as Record<string, string> & {Fade: string; Slides: string},
    {
        get: (_target, property: string) => `/${property.toLowerCase()}`,
    },
);
