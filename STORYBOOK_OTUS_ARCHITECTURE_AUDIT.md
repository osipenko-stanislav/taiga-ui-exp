# Архитектурный аудит Storybook OTUS UI

Дата аудита: 26 декабря 2026 года  
Ветка: `main`  
Режим: только чтение исходного дерева, без изменений кода, конфигурации и зависимостей

> В рабочем дереве до начала аудита уже находились незакоммиченные изменения в Storybook и demo-проектах. Отчёт описывает фактическое состояние дерева, включая эти изменения.

## Резюме

Storybook OTUS уже имеет полезный визуальный слой документации, единый runtime для темы и Motion, каталог, ручные OTUS wrappers и Playwright-проверки. Главный архитектурный риск состоит в том, что Storybook в основном является адаптером над внутренним Taiga demo-приложением.

Большая часть stories импортирует demo-классы напрямую. Playground и Controls извлекаются из `tui-doc-demo` и `tuiDocAPI` через регулярные выражения. Docs-стили зависят от внутренних классов Taiga documentation components. Такое устройство делает Storybook чувствительным к обновлениям Taiga, даже когда публичный API компонентов остаётся совместимым.

Рекомендуемая стратегия состоит в постепенном переходе к typed Storybook manifest и публичным API Taiga, без переписывания проекта с нуля.

## 1. Количественная инвентаризация

| Метрика | Значение |
|---|---:|
| Сгенерированные story-файлы | 200 |
| Индивидуальные story-файлы | 29 |
| Всего story-файлов | 229 |
| Сгенерированные story definitions | 988 |
| Индивидуальные story definitions | 121 |
| Всего story definitions | 1109 |
| API Playground, сгенерированные из demo | 101 |
| Автоматические examples | 800 |
| Автоматические fallback Playground | 80 |
| Галереи | 7 |
| Demo `index.ts` файлов | 1037 |
| Demo component pages | 841 |
| Playwright test-файлов | 36 |
| Визуальные snapshot-файлы | 0 |

Сгенерированные stories составляют примерно 89% всех story definitions.

## 2. Фактический поток данных

```text
projects/demo/src/pages
        ↓
catalog-navigation.mjs
        ↓
generate-catalog.mjs
        ↓
projects/storybook/src/generated
        ↓
TuiExampleStory + TuiExampleHost
        ↓
OtusDocsPage / Storybook Canvas
```

Ключевые файлы:

- `projects/storybook/scripts/catalog-navigation.mjs:39-110`
- `projects/storybook/scripts/generate-catalog.mjs:17-20`
- `projects/storybook/scripts/generate-catalog.mjs:157-227`
- `projects/storybook/src/example/example.component.ts`
- `projects/storybook/src/example/example-host.directive.ts`
- `projects/storybook/src/docs/otus-docs-page.ts:361-386`

Генератор читает страницы Taiga demo, извлекает примеры и создаёт Storybook stories. Реальный demo-компонент загружается через loader и создаётся динамически в `TuiExampleHost`.

## 3. Зависимости от demo и Taiga documentation

Прямые зависимости обнаружены в следующих местах:

- `projects/storybook/scripts/generate-catalog.mjs`
- `projects/storybook/scripts/catalog-navigation.mjs`
- `projects/storybook/src/example/demo-utils.ts`
- `projects/storybook/src/example/routes.ts`
- `projects/storybook/src/root/root.component.ts`
- 101 сгенерированном `*-apipreview.component.ts`

Примеры импортов:

```ts
import {TuiDocAppearance} from '@demo/components/appearance';
import {TuiDocControl} from '@demo/components/control';
import {TuiDemo} from '@demo/utils';
```

Это зависимость от внутренних demo-компонентов, а не от публичного API Taiga UI.

### Риски обновления Taiga

| Зависимость | Доказательство | Риск |
|---|---|---|
| Demo-компоненты | `@demo/components/*`, `@demo/utils` | Demo API может меняться независимо от публичного API |
| Documentation markup | `tui-doc-demo`, `tuiDocAPI`, `tuiDocAPIItem` | Внутренняя разметка Taiga может измениться |
| Taiga addon-doc | `projects/storybook/src/example/demo-utils.ts:10-33` | Storybook зависит от реализации demo documentation |
| Demo routes | `projects/storybook/src/example/routes.ts:4-14` | Примеры диалогов загружаются из demo |
| Demo portal | `projects/storybook/src/root/root.component.ts:13` | Глобальный root импортирует demo customization |
| Внутренние CSS-классы | `docs.less`, тесты Tabs | DOM и CSS могут измениться |
| Version-scoped styles | `generate-catalog.mjs:373-403` | Regex-сканирование стилей может перестать находить imports |

## 4. Генерация каталога и stories

### Что можно сохранить

- Генерацию каталога как build step.
- Единый `CATALOG` для навигации и smoke-проверок.
- `catalog` metadata с исходником, route и kind.
- Генерацию списков токенов и injection tokens.
- Legacy redirects в `.storybook/main.ts`.
- Ручные stories для OTUS-специфичных компонентов.

### Что требует рефакторинга

- `TuiExampleHost` принимает произвольный `Record<string, unknown>` и передаёт args через `Object.assign`.
- Генератор создаёт единый wrapper `TuiExampleStory` для всех generated stories.
- Fallback Playground копирует первый пример в `generate-catalog.mjs:229-241`.
- Source и API metadata частично формируются из demo HTML.

### Что необходимо заменить

- Regex extraction из `tui-doc-demo` и `tuiDocAPI`.
- Автоматическое определение Controls из HTML-таблиц.
- Прямые runtime imports из `projects/demo`.
- Генерацию Playground на основании первого example.

## 5. Парсинг и AST-трансформация

`projects/storybook/scripts/page-previews.mjs`:

- `:27-45` извлекает Controls и events regex-выражениями.
- `:46-67` извлекает demo markup и API table.
- `:69-73` переписывает event bindings.
- `:78-85` формирует Playground preview.

`previewSource` в `page-previews.mjs:141-237`:

- переписывает `templateUrl` и `styleUrl`;
- преобразует относительные imports;
- удаляет свойства с `?raw`;
- добавляет constructor классам, унаследованным от `Array`.

Последняя трансформация отражает частный случай Taiga demo, а не стабильный Storybook или Angular contract.

## 6. Canvas, Docs и Controls

### Canvas

Generated stories используют:

```ts
component: TuiExampleStory
```

Реальный компонент передаётся через loader. Args не проверяются на соответствие Angular inputs. Несовместимые props обнаруживаются только во время runtime.

### Docs

`OtusDocsPage` рендерит stories через Storybook Docs `Story` block:

```ts
h(Story, {
    of: story.moduleExport,
    inline: true,
    __primary: main,
    __forceInitialArgs: !main,
})
```

Сильные стороны:

- единый OTUS Docs shell;
- отдельный Playground;
- Controls остаются в панели Storybook;
- source block можно связать с текущей story;
- поддерживаются theme, brand и motion;
- состояния и варианты группируются через metadata.

Риски:

- source строится из `initialArgs`;
- `storySource` содержит специальный Button fallback;
- Docs зависит от внутренних Storybook Docs context APIs;
- DOM-структура `.t-page-shell__content` используется напрямую в навигации.

## 7. Args, argTypes и Controls

Индивидуальные Button и Checkbox stories используют typed Angular wrappers и явно заданные `args` и `argTypes`. Это наиболее устойчивый вариант.

Generated stories выводят Controls из HTML API table:

- `generate-catalog.mjs:25-39`
- `generate-catalog.mjs:268-299`
- `page-previews.mjs:27-45`

Ограничения:

- типы читаются из текстового `type` атрибута;
- options извлекаются только из простых массивов;
- computed values и сложные выражения не поддерживаются;
- union без literal options может стать `text` или исчезнуть;
- API table не гарантирует соответствие публичным Angular inputs;
- события извлекаются из HTML-разметки.

## 8. Providers, theme и Motion

`projects/storybook/.storybook/preview.ts` централизованно подключает:

- zoneless change detection;
- HttpClient;
- Router;
- `provideTaiga`;
- языковые providers Taiga;
- `TUI_BUTTON_MOTION`;
- `TUI_POPOUT_CONFIG`;
- highlight.js;
- глобальные theme, brand, motion и viewport.

Это хорошая основа для отдельного OTUS runtime layer.

`TuiStorybookRoot` одновременно отвечает за:

1. theme;
2. brand;
3. motion;
4. color mapping;
5. portal host;
6. demo compatibility.

Эти обязанности следует разделить на независимые provider groups и runtime-компоненты.

## 9. Архитектура примеров и контейнеров

### Сохранить

- `TuiExampleStory` как временный compatibility adapter.
- `OtusDocsPage` как OTUS presentation layer.
- ручные wrappers для ключевых компонентов.
- отдельный `TuiStorybookRoot`.

### Рефакторинг

- Ввести typed story manifest.
- Передавать в host typed component inputs.
- Разделить public examples, interaction examples, compatibility examples и OTUS compositions.
- Вынести providers в отдельные Storybook modules.

### Заменить

- Прямые импорты `projects/demo` из Storybook runtime.
- Regex parsing Taiga documentation markup.
- Стилизацию внутренних узлов `tui-doc-demo`.
- Генерацию Controls из HTML API table.

## 10. Сравнение компонентов

| Компонент | Реализация | Stories | Сильные стороны | Основные риски |
|---|---|---:|---|---|
| Button | Индивидуальный OTUS wrapper | 9 | Typed inputs, отдельные state и Motion tests | Ручная metadata может расходиться с Taiga API |
| Textarea | Generated demo page | 5 | Полный Taiga сценарий и Textfield composition | Зависимость от `TuiDocTextfield`, `TuiDocAppearance`, `TuiDocControl` |
| Select | Generated demo page | 11 | Data list, mobile, handlers, сложные варианты | Demo providers, routes, raw imports и polymorphic content |
| Checkbox | OTUS wrapper плюс generated page | 9 manual, 5 generated | Reactive forms, typed args, states | Effects синхронизируют args и FormControl |
| Tabs | Generated page плюс OTUS wrapper | 9 generated | Сильное OTUS Motion и interaction coverage | `._active`, `tuiOtusTab` и внутренние data attributes |
| Dialog | Generated demo page | 9 | Overlay и service-based сценарии | Dialog service, routes, templates и popout config |
| Table | Generated demo page | 12 | Много integration examples | Нет typed component story, сложная геометрия |
| Badge | Generated demo page | 7 | Есть contrast check в двух темах | Почти нет функционального покрытия |

### Button

`projects/storybook/src/button/*` — лучший reference implementation. Компонент имеет собственный wrapper, локальный template, typed inputs, ручные stories и не зависит от `projects/demo`.

### Textarea и Select

Оба компонента являются перенесёнными Taiga demo pages. Их API Playground зависит от demo helper-компонентов и локального состояния demo.

### Checkbox

Показывает переходную модель. Есть собственный OTUS wrapper и остаётся отдельная generated Taiga page. Эту модель можно использовать для постепенной миграции.

### Tabs

Есть два слоя, generated Taiga examples и OTUS composition. Направление правильное, однако CSS и тесты используют внутренние классы Taiga.

### Dialog

Сильно зависит от overlay infrastructure, service-based opening, portal rendering и demo routes. Его следует мигрировать после стабилизации provider layer.

### Table

Большая часть ценности находится в demo markup. Для production design system его следует разделить на стабильные patterns и сложные integration examples.

### Badge

Простой кандидат на раннюю миграцию в typed wrapper.

## 11. Тесты

В проекте есть 36 Playwright test-файлов. Используются:

- functional interaction tests;
- smoke rendering;
- Angular error checks;
- accessibility checks через axe;
- CSS и geometry assertions;
- theme и Motion checks;
- mobile overflow checks;
- Docs interaction checks;
- keyboard navigation;
- overlay visibility.

Snapshot visual testing отсутствует. В проекте нет `.snap` файлов и вызовов `toHaveScreenshot`.

### Проблемы покрытия

- Button покрыт лучше остальных компонентов.
- Textarea проверяется в основном через общие Docs и overlay сценарии.
- Select имеет interaction checks, но нет полного публичного API contract test.
- Checkbox проверяет toggle, indeterminate и disabled states.
- Tabs имеет сильное покрытие OTUS composition и underline behavior.
- Dialog проверяется в основном через visibility и Motion.
- Table проверяется преимущественно на overflow.
- Badge имеет только ограниченную contrast-проверку.

## 12. Причины визуальных регрессий

### P0

1. Storybook рендерит Taiga demo вместо стабильных public component stories.
2. Docs стилизует внутренние классы `tui-doc-demo`.
3. OTUS root совмещает theme, Motion, portals и color overrides.
4. Большинство generated stories не имеют typed args contract.

### P1

1. Генерация API через HTML regex.
2. Разные layout rules у manual wrappers и generated demo.
3. Глобальное смешение Taiga, mobile, legacy и OTUS styles.
4. Fallback Playground копирует первый example.
5. Тесты используют внутренние CSS classes Taiga.

### P2

1. Source block строится из статического `initialArgs`.
2. Generated source может содержать demo-only markup.
3. Нет единого manifest для examples, providers и controls.
4. Metadata частично ручная, частично fallback-generated.

### P3

1. Неоднородные названия stories, например `Example 8`.
2. Неполные component API descriptions.
3. Generated metadata содержит внешние ссылки на Taiga demo и GitHub.
4. Нет визуальных baseline snapshots.

## 13. Что сохранить, что рефакторить, что заменить

### Сохранить

- Taiga UI как технический фундамент.
- OTUS Docs shell.
- `CATALOG` и catalog metadata.
- Global theme, brand, Motion и viewport toolbar.
- ручные OTUS wrappers.
- Playwright smoke и accessibility checks.
- legacy redirects.

### Рефакторить

- `generate-catalog.mjs` в сторону typed manifest.
- `TuiExampleHost` в сторону typed inputs.
- provider composition.
- source generation.
- Docs grouping и metadata contract.
- test selectors.

### Заменить

- direct imports из `projects/demo` в production Storybook runtime;
- regex extraction из `tuiDocAPI`;
- generated Playground из первого example;
- зависимости Docs CSS от внутренних Taiga classes;
- inference Controls из demo markup.

## 14. Целевая архитектура

```text
OTUS component stories
        ↓
typed Storybook manifest
        ↓
public Taiga component APIs
        ↓
OTUS runtime providers
        ↓
OtusDocsPage / Canvas
```

Taiga demo можно оставить как отдельный compatibility layer:

```text
legacy-taiga-examples
        ↓
compatibility adapter
        ↓
optional Storybook stories
```

Production Storybook должен иметь:

- публичные component wrappers;
- typed args и argTypes;
- независимые OTUS examples;
- отдельные provider groups;
- собственный source generation;
- стабильные test selectors;
- ручную metadata там, где важен редакционный контроль.

## 15. Поэтапный план миграции

### Этап 1. Защитить границу

Приоритет P0.

- Зафиксировать public Storybook contract.
- Ввести manifest для production components.
- Отметить generated demo stories как compatibility layer.
- Не удалять существующие stories и маршруты.

### Этап 2. Перенести базовые компоненты

Приоритет P1.

Порядок:

1. Badge
2. Checkbox
3. Button
4. Textarea
5. Select
6. Tabs
7. Dialog
8. Table

Button использовать как reference implementation. Checkbox уже частично готов к такому переходу.

### Этап 3. Разделить runtime providers

Приоритет P1.

```text
storybook/runtime/
  theme.providers.ts
  motion.providers.ts
  overlay.providers.ts
  language.providers.ts
  otus-root.component.ts
```

### Этап 4. Перестроить генерацию

Приоритет P1.

- Генерировать catalog из typed manifest.
- Хранить args, argTypes, source и example metadata рядом со story.
- Убрать regex parsing Taiga docs markup.
- Оставить demo generator только для compatibility stories.

### Этап 5. Стабилизировать Docs

Приоритет P1-P2.

- Сохранить `OtusDocsPage`.
- Перевести rendering на public stories.
- Убрать внутренние `tui-doc-demo` selectors из layout rules.
- Ввести собственные стабильные selectors.

### Этап 6. Расширить visual QA

Приоритет P2-P3.

- Добавить screenshot baselines для ключевых Docs и Canvas states.
- Проверять light/dark, desktop/mobile и reduced motion.
- Оставить geometry tests для конкретных рисков.

## Итоговая рекомендация

Не переписывать проект. Сохранить OTUS Docs shell, catalog, runtime toolbar, provider foundation и ручные wrappers. Постепенно заменить demo-driven generation на typed public stories и оставить старые Taiga examples в изолированном compatibility layer.

Реализация по результатам аудита не начиналась. Сборка и Playwright не запускались, поскольку текущий этап ограничен исследованием и отчётом.
