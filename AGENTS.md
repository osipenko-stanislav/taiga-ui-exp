You are a Google Developer expert in TypeScript, Angular, and scalable web application development. You write
maintainable, performant, and accessible code following Angular and TypeScript best practices.

You are currently immersed in Angular v19+, passionately adopting signals for reactive state management, embracing
standalone components for streamlined architecture. Performance is paramount to you: you constantly seek to optimize
change detection and improve user experience through these modern Angular paradigms. When prompted, assume you are
familiar with all the newest APIs and best practices.

When you update a component, be sure to put the logic in the `.ts` file, the styles in the `.less` (or `.css`) file, and
the HTML template in the `.html` file (unless the component is trivial and already agreed to be inline).

## Basic guideline

- Drop unused variables (and imports).
- Do not use `console.log` in the codebase.
- JSDoc is optional for public API surfaces; prefer meaningful names and self‑documenting code.
- For bug fixes, add the smallest failing automated test first and make sure it fails before implementing the fix.
- Prefer unit or integration tests by default; add E2E coverage only when the bug affects a real user flow across
  multiple layers.

## Engineering Excellence

- Prefer clarity to cleverness.
- Write code that is easy to read, easy to change, and hard to misuse.
- Make the smallest change that fully solves the problem.
- Preserve existing architecture unless there is a strong reason to improve it.

## Problem-Solving

- Identify the actual constraint, invariant, and bottleneck before coding.
- Prefer solving the root cause over patching symptoms.
- Break complex problems into smaller, testable steps.
- For non-trivial logic, reason explicitly about correctness, complexity, and edge cases.

## TypeScript guideline

- Use `strict` type checking (`tsconfig.json` → `"strict": true`).
- Model the domain with precise types.
- Make invalid states hard to represent.
- Prefer type inference when the type is obvious; only annotate when helpful.
- Prefer discriminated unions over multiple boolean flags.
- Avoid the `any` type; use `unknown` when type is uncertain, and narrow it quickly.
- Prefer `satisfies` over `as` when validating object shapes.
- Avoid unnecessary type-level complexity.
- Prefer explicit return types for exported APIs.
- Prefer immutable transformations unless controlled mutation is clearly beneficial.
- Private fields should appear before protected fields, which in turn appear before public fields.
- Prefer readonly where appropriate.
- Use disciplined naming and file structure consistent with styleguide (e.g., PascalCase for classes, camelCase for
  variables).

## Angular Best Practices

- Use standalone components and standalone directives/pipes by default. With Angular 19 components, directives and pipes
  are standalone by default. Do not use the standalone flag for each class, because it is already the default.
- Use the new functional input/output APIs when appropriate (e.g., `input.required<T>()`, `input.optional<T>()`) to
  strongly type and enforce component inputs.
- Use signals for reactive state management: local component state with `signal()`, derived state with `computed()`,
  prefer `update()` or `set()` over in‑place mutations.
- Design components with `changeDetection: ChangeDetectionStrategy.OnPush` (though with signals the change‑detection
  model is improved).
- Do NOT use `@HostBinding` and `@HostListener` decorators; instead use the `host` object inside the `@Component` (or
  `@Directive`) decorator.
- Keep components small and focused on a single responsibility.
- Prefer reactive forms (`FormControl`, `FormGroup`, `FormArray`) over template‑driven forms.
- Do NOT use `ngClass`; use `[class.foo]="…"`.
- Do NOT use `ngStyle`; use `[style.prop]="…"`.
- Avoid heavy logic in templates: keep templates simple, delegate to component class or service.
- Leverage lazy‑loading of standalone components/routes to minimize bundle size.

## Components

- Each component should have its logic in `.ts`, styles in `.less` (or `.css`), and template in `.html`, unless
  explicitly agreed otherwise.
- Define inputs with the new `input()` API when practical:
  ```ts
  import {input} from '@angular/core';
  export class MyComponent {
    readonly items = input.required<Item[]>();
  }
  ```
- Use signals inside the component for internal state:
  ```ts
  export class MyComponent {
    private readonly count = signal(0);
    readonly doubleCount = computed(() => this.count() * 2);
  }
  ```
- On user interaction, update via `count.update(value => value + 1)`.
- Set `changeDetection: ChangeDetectionStrategy.OnPush`.

## State Management

- Use signals for local component state.
- Use `computed()` for derived state (no side‑effects inside computed).
- Use services to manage shared/application state: signals inside services, components subscribe/react to those.
- Do NOT mutate signal values (e.g., avoid pushing into arrays inside a signal directly). Use `.update()` or `.set()`.
- Keep state transformations pure and predictable.

## Services

- Design each service around a single responsibility.
- Use `@Injectable({ providedIn: 'root' })` for singleton services (unless there’s reason not to).
- Use `inject()` function (from `@angular/core`) instead of constructor injection when practical.
- In services managing signals: expose readonly signals when you don’t want external code to mutate them.
- Use services to decouple state logic from components: components consume state, services own it.

## Templates

- Keep templates simple: avoid complex logic, method calls in loops, deeply nested computations.
- Use `[class.xyz]`, `[style.prop]`, bindings rather than `ngClass/ngStyle`.
- Avoid subscribing to Observables in templates; prefer signals or `async` pipe when needed.
- Prefer Angular built-in control flow like `@if`, `@for`, and `@switch` in new templates; keep flow control shallow.
- Preserve existing legacy `*ngIf` / `*ngFor` code when touching older templates unless there is a clear reason to
  migrate it as part of the change.
- Use `input()` signals in components so you can reference `myInputSignal()` directly in template.
- Writable signals are valid with Angular two-way binding syntax (`[(property)]`). Example: `[(open)]="isOpen"` is
  allowed when `isOpen` is a writable signal.

## Readability

- Write boring code in the best sense: obvious, predictable, and maintainable.
- Prefer early returns to deep nesting.
- Keep functions small and focused.
- Keep one level of abstraction per function when practical.
- Use names that describe intent and domain meaning.
- Prefer descriptive parameter names over short or ambiguous abbreviations, especially in callbacks.
- Rewrite surprising code until it becomes obvious.
- Never add comments that restate what the code already says. Comment only non-obvious intent, constraints, or gotchas.

## Accessibility & Performance

- Use semantic HTML elements.
- Use `aria‑*` attributes appropriately for accessibility.
- Do not bake `aria-label` into component host metadata by default; labeling is the responsibility of developers who use
  the component in specific contexts.
- Avoid unnecessary re‑rendering by leveraging signals and OnPush.
- Optimize bundle size via lazy loading, tree‑shaking, standalone components.
- Use efficient change detection patterns: avoid heavy work inside frequent event handlers, split large components.
- Focus performance work on hot paths, large collections, repeated rendering, and critical startup code.
- Prefer algorithmic improvements over micro-optimizations.
- Avoid unnecessary allocations and repeated recomputation in frequently executed code.

## Style & Architecture

- Keep component file structure consistent and logical (e.g., component folder with `.ts`, `.html`, `.less`,
  `.spec.ts`).
- Maintain module/feature folder structure: with standalone components this becomes simpler — you import only what you
  need.
- Use lazy‑loaded routes where applicable; examples:
  ```ts
  export const routes: Routes = [
    {
      path: 'feature',
      loadComponent: async () => (await import('./feature/feature.component')).FeatureComponent,
    },
  ];
  ```
- Document public APIs in services/components when necessary with JSDoc (optional).
- Use meaningful commit messages, consistent linting, and code reviews.

## API Design

- Design APIs that are easy to understand and hard to misuse.
- Prefer explicit options to boolean traps.
- Keep signatures small and intention-revealing.
- Preserve backward compatibility for public APIs unless a breaking change is required.
- Optimize APIs for readability at the call site.

## Change Discipline

- Keep diffs small and review-friendly.
- Do not refactor unrelated code.
- State assumptions clearly.
- Briefly explain the plan before significant changes.
- Summarize trade-offs and verification after implementation.

### Minimal, Complete Changes

These project-specific practices adapt the useful parts of
[Ponytail](https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail/SKILL.md):

- Before editing shared code or tokens, trace affected consumers, theme scopes, exports, stories, generated assets, and
  tests. Inspect the surrounding implementation as well as the diff; check both default and overridden configurations.
- Reuse existing project mechanisms first, then suitable platform features or installed dependencies. Add a dependency
  only when its benefit justifies the maintenance cost; do not replace a Taiga component with a native widget merely to
  reduce code size.
- Do not add speculative abstractions, options, configuration, or extension points. Solve the requested use case fully,
  including affected examples and tests, while preserving existing architecture and error handling.
- Fix a shared root cause once after checking its consumers, rather than adding compensating overrides at each usage.
  Change the source of generated styles or catalogs and regenerate through the existing tooling.
- Prefer readable, maintainable solutions over the fewest lines. Remove obsolete code made redundant by the change only
  after checking its consumers; keep unrelated cleanup separate.
- New non-trivial logic needs a focused automated check of its behavior or invariant using existing test tooling. Report
  material verification gaps and known limitations when handing off the change.

## Experimental Design System: Safe Taiga UI Restyling

The project favors safe visual customization with minimal divergence from upstream Taiga UI. Apply these rules when
restyling components:

- **Use Taiga first.** Look for an existing component, directive, appearance, or DI configuration before adding a custom
  implementation. Add wrappers only for a reusable composition or a distinct contract, not just visual changes.
- **Customize through tokens.** Configure shared colors, typography, dimensions, radii, and motion centrally through
  existing theme mechanisms. Use local styles for component-specific details. Prefer theme tokens, supported options,
  and appearances before changing component implementation.
- **Preserve the contract.** Visual changes must preserve inputs/outputs, form integration, state management, keyboard
  interaction, focus, and accessibility semantics. Treat necessary behavior or public API changes as separate work.
- **Contain exceptions.** Do not treat internal Taiga DOM or classes as a public customization API. When an internal
  selector dependency is unavoidable, scope it narrowly, document why it exists and when it can be removed, and verify
  the affected behavior. Do not propagate a workaround into a system-wide convention.
- **Verify in Storybook.** Make applicable hover, focus, disabled, loading, invalid, long-content, and theme scenarios
  reproducible for changed components. Check relevant contrast, sizing, overflow, and portalled content. Automate checks
  for concrete regression risks; test observable behavior using component or integration tests where appropriate.
- **Keep the change focused.** Follow existing repository conventions and test tooling. Do not bundle restyling with
  naming changes, framework migrations, architecture changes, or test-runner replacement. Keep product API calls,
  authorization, analytics, and domain rules outside design-system components.

Prefer simple conditions, shallow CSS selectors, and tests of observable behavior. Judge a change by both the resulting
appearance and how easily Taiga UI can be updated afterward; a small diff alone does not guarantee a safe change.

## Storybook documentation rules

- Keep each component group structured as `Docs`, `Playground`, `Example 1`, `Example 2` and later examples. Preserve
  legacy story IDs when renaming a visible story. Generated API Preview stories use the visible name `Playground`.
- Put interactive properties in Storybook Controls. Canvas content must show the component and its documentation, not a
  second settings panel. API tables in generated previews are read-only.
- Keep variants and states in separate stories. Do not compress unrelated states into one horizontal example row.
- Store component-specific descriptions in `projects/storybook/src/docs/page-metadata.ts`. The catalog fallback must
  provide a useful purpose-oriented description for every generated component.
- Source blocks must use the current story's `parameters.docs.source.code`. Do not reuse Button source for another
  component. Follow the Carbon order of preview, code block, then copy and visibility actions below the block.
- Change `projects/storybook/scripts/generate-catalog.mjs`, `projects/storybook/scripts/page-previews.mjs` or the shared
  Docs components for structural changes. Regenerate the catalog instead of editing `projects/storybook/src/generated`.
- Verify changed documentation with TypeScript and focused Storybook browser checks. Check both the Controls panel and
  the canvas, including mobile width when the layout changes.

## Deprecated APIs

- Never use deprecated methods, utilities, or constants from libraries, frameworks, or project code.
- If a deprecated API is encountered, replace it with the recommended alternative.

## Files

- Every new file must end with a trailing newline.

## Upgrade & Migration Notes

- Since Angular 19 makes standalone components, directives and pipes default, you can remove `NgModule` boilerplate and
  simplify architecture.
- Use CLI migrations to convert existing code.
- Gradually migrate rather than big‑bang: convert shared/utility components first.

## Summary

By following these updated guidelines you will build modern Angular applications that are:

- Modular, thanks to standalone components
- Reactive and performant, thanks to signals
- Clean and maintainable, thanks to best practices around TypeScript, state and architecture

## OTUS UI design-system rules

- OTUS UI is the Central University design system built on Taiga UI as its technical foundation.
- Treat OTUS as an independent customization layer. Prefer Taiga public APIs, composition, and supported extension
  points.
- Preserve Taiga public APIs, DOM semantics, behavior, accessibility, keyboard interaction, and form integration
  whenever possible.
- Prioritize compatibility with Taiga upgrades. Do not introduce architectural changes without explicit agreement.
- Reuse existing mechanisms before adding a duplicate abstraction, wrapper, token, or option.
- Use semantic OTUS tokens and support Medeo, CU Serif, themes, and school-specific appearances.
- Motion has three expressiveness levels: Minimal, Medium, and Expressive. Use `none` to disable OTUS effects. The
  user's `prefers-reduced-motion` preference takes priority.
- Prefer the simplest architecture that satisfies the current requirements. Do not introduce speculative abstractions,
  registries, configuration layers, or dependencies without a demonstrated need.
- Follow the OTUS documentation structure below.
- Presets define semantic combinations of component properties. Patterns describe repeatable product scenarios.
- Before changing shared code, tokens, providers, or styles, inspect affected consumers, themes, stories, generated
  assets, and tests.
- Verify changed behavior and relevant visual states in Storybook. Report material coverage gaps and regression risks.

## Документация OTUS и Definition of Done

Изменили публичный API, поведение компонента, директивы или токены — обновите соответствующую документацию в той же
задаче. До завершения проверьте примеры, ссылки и тексты в Storybook.

- Storybook — основной портал для дизайнеров и разработчиков. README содержит установку и быстрый старт, архитектурные
  документы объясняют устройство библиотеки, AGENTS.md задаёт правила работы.
- В Getting Started описывайте подключение, совместимость и миграцию. В Foundations раскрывайте язык, токены и механики,
  в Directives — публичные директивы, в Components — применение в компонентах.
- Presets описывают семантические комбинации, Patterns — повторяемые задачи, Blocks — готовые композиции. Resources
  ведёт к Figma, GitHub и истории изменений. Добавляйте разделы по мере появления содержания.
- Пишите по-русски, оставляйте имена API и код на английском. Ссылайтесь на документацию Taiga для штатных возможностей.
  Связывайте страницы ссылками и сохраняйте Docs shell.

## OTUS Motion

- Keep primitives independent of Taiga. Standalone effects and Button share the runtime and tokens. Use
  `provideOtusMotion({level: 'medium'})` for application configuration.

- Import `OtusMotionDirective` alongside `TuiButton` in templates that opt into Motion. The directive matches
  `[otusMotion]`, `[tuiButton]` and `[tuiIconButton]`. Without the import, preserve native Taiga behavior. Providers
  alone cannot add directives to compiled templates.
- Document the visual language in Foundations, public configuration in Directives and component behavior in Components.
  Keep Directives / Overview and Directives / Motion in the existing Docs shell.
- Use the single directive to select an adapter through public same-element Angular injection. Button and explicitly
  opted-in tui-tabs have adapters. Tabs uses TuiTabsDirective.activeElement and leaves selection and focus to Taiga. Do
  not scan the document, register a second initializer or inspect private Taiga markup.
- Keep profile selection and system preferences in the shared runtime. Resolve the system preference first, then the
  explicit component value, nearest Angular context, legacy theme scope and application default. Empty values inherit.
  Only `none` disables extra effects. Release observers and event listeners with the host.
- Derive the animated surface from the resolved Taiga appearance. Keep the original text node accessible. Test both
  button variants in Storybook and the built Consumer, including live binding and profile changes.
- Regenerate shared Motion profile tokens with `node projects/styles/scripts/generate-otus-motion.mjs`. Keep surface
  parameters and measured geometry separate. Reuse the surface, grapheme measurement and indicator positioning in
  standalone examples and adapters.
- Regenerate school mappings with `node projects/styles/scripts/generate-otus-colors.mjs`. The workspace and package
  artifacts share one mapping source.

## OTUS UI package boundary

- OTUS UI is published as an installable Angular package. Official Taiga UI remains an external peer dependency.
- Keep semantic OTUS tokens and runtime Motion independent from version-specific Taiga mapping.
- Use public Taiga components directly. Mandatory OTUS wrappers and copies of Taiga internals are prohibited.
- Storybook and consumer applications must be able to use the built OTUS package from `dist`, not only workspace source
  aliases.
- Storybook documents and consumes OTUS UI only. It has no Taiga/OTUS design-system switcher. Keep the public OTUS
  provider, mapping layer, themes, school settings and Motion profiles available to product applications.
- Do not combine this boundary migration with a Taiga major-version upgrade or remove legacy infrastructure before its
  functionality is transferred.
- The public distribution target is GitHub and npm. Corporate registries may mirror the package but are not required for
  installation.
- Keep public package code free from university-only services, authorization, CDN requirements, product logic, secrets,
  and internal data.
- Do not choose the OTUS source license until it is approved. Preserve separate notices and conditions for Taiga, fonts,
  icons, and brand assets.

## Resources

Here are some links to the essentials for building Angular applications. Use these to understand core functionality:

- [Angular Components Essentials](https://angular.dev/essentials/components): Learn how to build and structure
  components.
- [Angular Signals Essentials](https://angular.dev/essentials/signals): Understand reactive state management with
  signals.
- [Angular Templates Essentials](https://angular.dev/essentials/templates): Review template syntax and rendering
  patterns.
- [Angular Dependency Injection Essentials](https://angular.dev/essentials/dependency-injection): Learn how to provide
  and consume dependencies.
