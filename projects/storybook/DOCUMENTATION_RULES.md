# Storybook documentation rules

These rules keep the OTUS Storybook compatible with the Carbon-style documentation model.

## Page structure

Each component group exposes the following navigation order

1. `Docs`
2. `Playground`
3. `Example 1`
4. Further examples in their own stories

`Docs` is the reading page. `Playground` is the technical story with controls. Examples show focused usage and states.
Variants and states are separate stories so each page remains readable and independently linkable.

## Controls and canvas

Component properties are edited through Storybook Controls. The canvas contains the live component and its documentation.
It must not contain a second settings panel for the same properties. Generated API tables are read-only. When a demo
class needs values from Controls, use the shared example host and pass Storybook args into that class.

## Descriptions

Use `src/docs/page-metadata.ts` for component-specific descriptions. The generated catalog fallback must still explain
the component's purpose and what the page contains. Do not leave a component with an empty description or a placeholder
sentence.

## Source blocks

Use the source from the current story's `parameters.docs.source.code`. The visual order follows Carbon

1. live preview
2. readable dark code block with syntax highlighting
3. `Показать код` or `Скрыть код`
4. `Скопировать код`

Actions stay below the code block. They do not appear in a side column. Structural changes belong in the generator or
shared Docs components. Generated files are disposable and must be regenerated.

## Verification

After changing documentation structure, run TypeScript checks and focused Playwright checks. Verify at least one API
Preview, one Docs page, one Playground Controls interaction and the 390px mobile layout.
