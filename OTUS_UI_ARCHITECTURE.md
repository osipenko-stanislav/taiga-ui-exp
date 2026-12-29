# OTUS UI architecture

OTUS UI is an installable Angular library that adds the Central University visual language on top of the public Taiga UI
API. Taiga remains an external technical foundation. OTUS does not replace standard Taiga components with mandatory
wrappers and does not modify Taiga source code.

## Public package

The first package boundary is `@otus-ui/core` in `projects/otus-ui`. Angular and Taiga packages are peer dependencies.
Consumers import providers and semantic mappings from the package and continue to use Taiga components directly.

```ts
import {provideOtusUi} from '@otus-ui/core';

bootstrapApplication(AppComponent, {
  providers: [provideOtusUi({motion: 'medium'})],
});
```

The package exposes three stable areas. `provideOtusUi` is the runtime configuration boundary. `OTUS_TAIGA_MAPPING`
contains the version-sensitive Taiga references. `OtusMotionService` and the package stylesheet provide the runtime
Motion contract without using the fork-only `TUI_BUTTON_MOTION` token.

## Mapping and Motion

Semantic OTUS names are kept separate from Taiga CSS variable names in the mapping layer. The initial mapping covers
color tokens, typography and public appearances. Motion supports Minimal, Medium and Expressive. Use `none` to disable
additional OTUS effects. `prefers-reduced-motion` disables effects regardless of the configured level.

### Button adapter

Import `OtusMotionDirective` from `@otus-ui/core` alongside `TuiButton` in each standalone template that uses Motion.
Angular matches `[otusMotion]`, `[tuiButton]` and `[tuiIconButton]` at compile time. Without this import, buttons retain
native Taiga behavior even when the application provides OTUS configuration.

```html
<section otusMotion="expressive">
  <button tuiButton>Continue</button>
  <button
    tuiButton
    otusMotion="none"
  >
    Cancel
  </button>
</section>
```

The directive inherits a signal from its nearest parent through Angular DI. A public same-element `TuiButton` enables
one `OtusButtonMotionRuntime` instance after rendering. The adapter reads the optional public loading signal. Other
hosts supply a context only. No provider scans the document. Tabs opts in on the public tui-tabs host. Its adapter reads
TuiTabsDirective.activeElement and styles the existing selection indicator.

`provideOtusUi({motion: 'medium'})` configures the initial setting. The default is `minimal`.
`OtusMotionService.setLevel()` changes it at runtime. The system preference takes priority, followed by the button
value, nearest explicit Angular context, legacy `data-otus-motion` theme scope and application setting. An empty
attribute or null inherits. `none` disables additional effects while preserving Taiga behavior. The service retains
`none` as the disabled state.

The mapping layer supplies the same appearance to both buttons. During measurement the host does not transition its
background, border color or shadow. A single decorative backdrop paints those properties and inherits the radius.
Minimal changes color only. Medium insets the surface by 2 px. Expressive uses the spring curve and staggered grapheme
roll. The accessible name comes from the original label. Taiga retains focus, keyboard, disabled and loading behavior.

## Visual mapping

`styles/otus-ui.less` includes the official Taiga theme, fonts, school palettes and `styles/mapping.less`. The visual
scope starts at `data-design-system="otus"` on `tui-root`. Set `data-brand` and `tuiTheme` there so overlays share the
same tokens. A sibling Taiga root retains its own defaults. Storybook and Consumer both load this entry from the built
package.

Taiga 5.27 supplies the appearance states, focus rules, shadow scale and control behavior. The mapping assigns semantic
colors, type, heights, padding and radii to public Taiga variables. Component selectors cover visual properties that
Taiga hardcodes, including Button weight and CardLarge radii. For size S, a floating label cannot share 32 px with the
value. The adapter keeps the label accessible and hides it on focus or when filled. Taiga 5.27 exposes no public
empty-state attribute for multi fields or inputs without a placeholder. Recheck the scoped `_empty` fallback on upgrades
and remove it when Taiga supports this layout. Associate each label and input using `for` and `id`. The heading
reference in `OTUS_TAIGA_MAPPING.typography.heading` resolves to `--tui-typography-heading-h5`.

## Motion responsibilities

Публичные `press`, `text` и `text-reveal` используют общий MotionSurface. Button и IconButton передают в него состояние
Taiga. Независимые переходы через `otusMotionEffect` переиспользуют измерение графем, задержки и токены профиля. Angular
сохраняет исходные узлы и привязки. Декоративные слои живут только во время эффекта. Состав каталога и параметры
приведены в Storybook, контракты реализации — в [MOTION.md](projects/storybook/MOTION.md).

Motion Runtime resolves the application level, nested Angular contexts and the system preference. Motion Adapters
connect that runtime to a component through its public API. Button and Tabs use the shared profile durations and curves.
Tabs measures the selected element through the public Taiga API and lets CSS retarget transitions from the current
position.

Standalone effects and component adapters share one runtime and token set. The package does not scan the document, use
`MutationObserver` to discover controls, or depend on private Taiga markup. Components without an adapter safely keep
their native behavior.

### Resolution order

`prefers-reduced-motion: reduce` resolves to `none` first. The next values are a local component setting, the nearest
`otusMotion` context, a legacy `data-otus-motion` scope and the application default. An empty value inherits.
`OtusMotionService.setLevel()` changes the application default at runtime.

## Storybook and consumer verification

Storybook is the OTUS UI documentation consumer. Its target depends on the `otus-ui` library build and imports
`provideOtusUi` through the package entry point. `projects/otus-consumer` is a small clean Angular application that
builds against `dist/otus-ui` and uses Taiga components directly.

Storybook does not expose a Taiga/OTUS design-system switcher. This keeps its runtime equal to a real OTUS product
application and avoids conditional providers, duplicated styling paths and mode-specific story behavior.

The existing Docs shell, native stories, routes, IDs and visual QA remain in place while components move gradually.
Legacy generated stories are removed only after their examples and links are represented by native stories.
