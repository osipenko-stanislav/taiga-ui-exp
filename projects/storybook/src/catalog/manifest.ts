// Typed entry point for the local OTUS Storybook catalog.
// Data is tracked in ./catalog.ts and validated by scripts/generate-catalog.mjs:
// the catalog must not import @demo or projects/demo.
import {
    CATALOG as CATALOG_DATA,
    ICON_NAMES,
    INJECTION_TOKENS,
    OTUS_COLOR_MAPPING,
    OTUS_DIMENSION_TOKENS,
    OTUS_MOTION_MAPPING,
    STYLE_TOKENS,
} from './catalog';

export type CatalogStoryKind = 'gallery' | 'example' | 'api' | 'playground';

export interface CatalogStory {
    readonly id: string;
    readonly kind: CatalogStoryKind;
    readonly name: string;
}

export interface CatalogGroup {
    readonly title: string;
    readonly examples: number;
    readonly source: string;
    readonly storyId: string;
    readonly route: string;
    readonly stories: readonly CatalogStory[];
}

export const CATALOG: readonly CatalogGroup[] = CATALOG_DATA;

export const STORYBOOK_MANIFEST = {
    catalog: CATALOG,
    icons: ICON_NAMES,
    injectionTokens: INJECTION_TOKENS,
    styleTokens: STYLE_TOKENS,
    dimensionTokens: OTUS_DIMENSION_TOKENS,
    colorMapping: OTUS_COLOR_MAPPING,
    motionMapping: OTUS_MOTION_MAPPING,
} as const;

export {
    ICON_NAMES,
    INJECTION_TOKENS,
    OTUS_COLOR_MAPPING,
    OTUS_DIMENSION_TOKENS,
    OTUS_MOTION_MAPPING,
    STYLE_TOKENS,
};
