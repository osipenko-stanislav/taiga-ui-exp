# @otus-ui/core

Библиотека оформления и движения для Angular. Пример проверен с Angular 19.2.25. Соберите пакет в корне репозитория
командой `npx nx build otus-ui`. В приложении замените путь в команде на путь к полученной сборке.

```bash
npm install /path/to/dist/otus-ui @taiga-ui/cdk@5.27.0 @taiga-ui/core@5.27.0 @taiga-ui/kit@5.27.0 @taiga-ui/styles@5.27.0
```

```ts
import {provideOtusMotion} from '@otus-ui/core';

bootstrapApplication(AppComponent, {
  providers: [provideOtusMotion({level: 'medium'})],
});
```

Для общей конфигурации OTUS можно передать Motion через `provideOtusUi({motion: 'medium'})`. Если одновременно задан
`provideOtusMotion`, его `level` имеет приоритет.

## Оформление

Подключите один раз в глобальном Less приложения.

```less
@import '@otus-ui/core/styles/otus-ui.less';
```

Задайте область OTUS на `tui-root`, чтобы диалоги и выпадающие списки наследовали ту же тему.

```html
<tui-root
  data-design-system="otus"
  data-brand="otus-tech"
  tuiTheme="light"
>
  <button
    tuiButton
    type="button"
    appearance="accent"
  >
    Продолжить
  </button>
</tui-root>
```

Для перехода с прежней версии добавьте `data-design-system="otus"` на корневой контейнер. Отдельный импорт
`styles/themes.less` больше не нужен. Соседние области без маркера сохраняют оформление Taiga. Школу задаёт `data-brand`
(`otus-university` по умолчанию, `otus-tech`, `otus-design`, `otus-nature`), тему — `tuiTheme` (`light` или `dark`).
Настройки провайдера сами по себе не устанавливают атрибуты DOM.

Компоненты используют Medeo. Для акцентных заголовков доступно семейство `var(--otus-font-serif)` с начертаниями CU
Serif Regular, Italic, Bold и Condensed. Задавайте переопределения семантических переменных на границе темы. Например,
`--otus-radius-m` определяет `--tui-radius-m`. Встроенные `size`, `appearance` и привязки форм остаются у Taiga.

В поле размера S подпись уступает место значению при вводе и фокусе. Свяжите `label[tuiLabel]` и `input[tuiInput]` через
`for` и `id`, чтобы у поля оставалось доступное имя.

## Motion

Импортируйте `TuiButton` из `@taiga-ui/core` и `OtusMotionDirective` из `@otus-ui/core` в массив `imports` компонента.

```html
<section otusMotion="expressive">
  <button tuiButton>Продолжить</button>
  <button
    tuiButton
    otusMotion="none"
  >
    Отмена
  </button>
</section>
```

Angular подключает Motion к кнопкам `tuiButton` и `tuiIconButton` в шаблоне, где доступна директива. В шаблоне дочернего
компонента нужен собственный импорт. Без импорта действует штатное поведение Taiga.

В Storybook откройте Directives → Motion для настройки наследования и Основы → Эффекты → Движение для выбора уровня и
эффектов. При миграции используйте `none` для отключения и `OtusMotionSetting` для переменных, которые могут хранить это
значение.

Для независимого эффекта достаточно импортированной директивы и стилей пакета.

```html
<section
  otusMotion
  otusMotionEffect="slide-reveal"
  [otusMotionOptions]="{distance: 16}"
>
  Материалы курса
</section>
```

Примеры с актуальным кодом и параметрами находятся в Storybook → Основы → Эффекты → Движение → Каталог.

## Совместимость и миграция

Пружинные эффекты используют `motion-dom`, который устанавливается вместе с `@otus-ui/core`. Дополнительная конфигурация
приложения для них не требуется.

Пакет рассчитан на Angular 19 и Taiga UI 5. Angular и Taiga UI остаются peer-зависимостями. OTUS Motion не требует
обязательных wrappers и не меняет штатный API Taiga. Подключайте `OtusMotionDirective` только в тех standalone шаблонах,
где нужны эффекты.

Если в приложении использовалось значение `off`, замените его на `none`. Пустой `otusMotion` наследует контекст, а
`prefers-reduced-motion` всегда отключает дополнительные эффекты. Для компонентов без адаптера можно оставить директиву
на области интерфейса: она передаст контекст потомкам и не изменит поведение самого компонента.

Подробное устройство runtime, токенов, примитивов и адаптеров описано в [OTUS Motion](../storybook/MOTION.md).
Интерактивные примеры находятся в Storybook в разделах `Directives / Motion` и `Основы / Эффекты / Движение`.
