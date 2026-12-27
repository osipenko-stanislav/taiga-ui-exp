# @otus-ui/core

Публичная Angular-библиотека OTUS UI. Пакет подключается поверх официальной
Taiga UI и не заменяет стандартные компоненты обязательными wrappers.

```bash
npm install @otus-ui/core @taiga-ui/cdk@5.27.0 @taiga-ui/core@5.27.0 @taiga-ui/kit@5.27.0 @taiga-ui/styles@5.27.0
```

```ts
import {provideOtusUi} from '@otus-ui/core';

bootstrapApplication(AppComponent, {
    providers: [provideOtusUi({motion: 'medium'})],
});
```

Подключите `styles/otus-ui.less` из пакета в сборке приложения. Он включает
семантические переменные OTUS, Motion и локальные файлы Medeo и CU Serif.
