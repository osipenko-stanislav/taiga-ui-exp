# OTUS UI architecture

OTUS UI is an installable Angular library that adds the Central University
visual language on top of the public Taiga UI API. Taiga remains an external
technical foundation. OTUS does not replace standard Taiga components with
mandatory wrappers and does not modify Taiga source code.

## Public package

The first package boundary is `@otus-ui/core` in `projects/otus-ui`. Angular
and Taiga packages are peer dependencies. Consumers import providers and
semantic mappings from the package and continue to use Taiga components
directly.

```ts
import {provideOtusUi} from '@otus-ui/core';

bootstrapApplication(AppComponent, {
    providers: [provideOtusUi({motion: 'medium'})],
});
```

The package exposes three stable areas. `provideOtusUi` is the runtime
configuration boundary. `OTUS_TAIGA_MAPPING` contains the version-sensitive
Taiga references. `OtusMotionService` and the package stylesheet provide the
runtime Motion contract without using the fork-only `TUI_BUTTON_MOTION` token.

## Mapping and Motion

Semantic OTUS names are kept separate from Taiga CSS variable names in the
mapping layer. The initial mapping covers color tokens, typography and public
appearances. Motion supports Minimal, Medium, Expressive and `none` levels.
`prefers-reduced-motion` disables effects regardless of the configured level.

## Storybook and consumer verification

Storybook remains the documentation consumer. Its target depends on the
`otus-ui` library build and imports `provideOtusUi` through the package entry
point. `projects/otus-consumer` is a small clean Angular application that
builds against `dist/otus-ui` and uses Taiga components directly.

The existing Docs shell, native stories, routes, IDs and visual QA remain in
place while components move gradually. Legacy generated stories are removed
only after their examples and links are represented by native stories.
