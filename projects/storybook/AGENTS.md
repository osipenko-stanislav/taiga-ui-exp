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
- Keep one shared OTUS component catalog. Storybook is an OTUS UI documentation consumer and has no Taiga/OTUS
  design-system mode switch.
- Use public OTUS entry points in Storybook. Standard components remain direct Taiga components with the OTUS provider
  and runtime layer.

## Documentation

- Следуйте Definition of Done из корневого AGENTS.md. Выбирайте применимые разделы в порядке чтения. Начните с
  назначения и быстрого старта, покажите интерактивный пример и варианты. Затем опишите API, конфигурацию, наследование,
  рекомендации, ограничения и доступность. Завершите ссылками на материалы и исходный код.
- Для Motion проверяйте работу Controls, соответствие кода текущим параметрам, клавиатуру, none и
  prefers-reduced-motion. Сверяйте Docs и Canvas на узком экране. Не создавайте локальный runtime в примерах.

- Use Carbon Storybook as the structural reference for Docs.
- Write documentation in Russian with meaningful component and story names.
- Keep Docs, Playground, and examples distinct. Keep variants and states in separate stories.
- Render API tables only in documentation. Keep them read-only.
- Source examples must accurately represent the demonstrated component and its public API. Avoid exposing demo-only
  infrastructure in user-facing code examples.
- Preserve existing story IDs, routes, examples, and links when changing visible names.
- A migrated story must preserve applicable functionality, visual behavior, accessibility, examples, and existing links.
  Verify parity before removing its legacy implementation.

## Preview and Controls

- Keep Canvas and Docs working for every changed story.
- Make all intended Controls functional in both light and dark themes where applicable.
- Give each component the preview environment it needs. Do not spread component-specific providers or styles globally
  without a demonstrated need.
- Do not replace real Taiga or OTUS components with visual imitations.
- Do not hide component defects with global CSS overrides. Scope unavoidable internal selectors narrowly and document
  the dependency.
- Storybook always uses the same public `@otus-ui/core` entry point as product applications. Do not add conditional
  provider paths or toolbar state for a Taiga mode.

## Verification

- Check visual changes in a browser at relevant desktop and mobile widths, themes, motion levels, and overlay states.
- A successful build does not prove that the UI is correct.
- Do not weaken tests to make checks pass.
- Do not update visual baselines without reviewing the differences and recording the reason.
- Report the actual functional, accessibility, and visual coverage, including unverified scenarios.
