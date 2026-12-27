# Storybook OTUS UI instructions

## Stories and public APIs

- Prefer native Angular stories that use public Taiga APIs.
- Do not create new dependencies on the internal structure of Taiga Demo or Taiga Documentation.
- Do not extract new Playgrounds or Controls with regex transformations of documentation HTML.
- Keep existing generated stories and routes until each story is migrated.
- Never edit generated files manually. Change their source or generator and regenerate them.
- Use typed `args` and `argTypes` for interactive properties.
- Create a wrapper only when it provides a real reusable contract or composition.
- Keep service properties, loader inputs, and other documentation-only values out of Controls.
- Keep one shared component catalog for the `Taiga UI` and `OTUS UI` design-system modes. Do not duplicate stories for the mode switch.
- Use public OTUS entry points in Storybook. Standard components must remain direct Taiga components in both modes.

## Documentation

- Use Carbon Storybook as the structural reference for Docs.
- Write documentation in Russian with meaningful component and story names.
- Keep Docs, Playground, and examples distinct. Keep variants and states in separate stories.
- Render API tables only in documentation. Keep them read-only.
- Source examples must accurately represent the demonstrated component and its public API. Avoid exposing demo-only infrastructure in user-facing code examples.
- Preserve existing story IDs, routes, examples, and links when changing visible names.
- A migrated story must preserve applicable functionality, visual behavior, accessibility, examples, and existing links. Verify parity before removing its legacy implementation.

## Preview and Controls

- Keep Canvas and Docs working for every changed story.
- Make all intended Controls functional in both light and dark themes where applicable.
- Give each component the preview environment it needs. Do not spread component-specific providers or styles globally without a demonstrated need.
- Do not replace real Taiga or OTUS components with visual imitations.
- Do not hide component defects with global CSS overrides. Scope unavoidable internal selectors narrowly and document the dependency.
- `Taiga UI` mode must not receive OTUS tokens, school settings, or OTUS Motion. `OTUS UI` mode must use the same package entry point as product applications.

## Verification

- Check visual changes in a browser at relevant desktop and mobile widths, themes, motion levels, and overlay states.
- A successful build does not prove that the UI is correct.
- Do not weaken tests to make checks pass.
- Do not update visual baselines without reviewing the differences and recording the reason.
- Report the actual functional, accessibility, and visual coverage, including unverified scenarios.
