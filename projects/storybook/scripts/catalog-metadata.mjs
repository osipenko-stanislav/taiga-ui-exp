const categoryLabels = new Map([
    ['Documentation', 'Основы'],
    ['Components', 'Компоненты'],
    ['Form', 'Компоненты'],
    ['Layout', 'Компоненты'],
    ['Navigation', 'Компоненты'],
    ['Charts', 'Компоненты'],
    ['Tools', 'Основы'],
]);

const pathLabels = new Map([
    ['Buttons', 'Кнопки'],
    ['Directives', 'Директивы'],
    ['Inputs', 'Поля ввода'],
    ['Modals', 'Модальные окна'],
    ['Toggles', 'Переключатели'],
    ['Pipes', 'Пайпы'],
    ['Services', 'Сервисы'],
    ['Utils', 'Утилиты'],
]);

const figmaByRoute = new Map();

export function pageMetadata(page) {
    const [section, ...rest] = page.path;
    const category = categoryLabels.get(section) ?? 'Компоненты';
    const path = rest[0] === 'Styles' ? rest.slice(1) : rest;
    let normalizedPath = path[0] === 'Customization' ? ['Настройка', ...path.slice(1)] : path;

    normalizedPath = normalizedPath.map((segment) => pathLabels.get(segment) ?? segment);

    if (normalizedPath.at(-1) === 'FluidTypography') {
        normalizedPath = ['Типографика', 'Адаптивная типографика'];
    }
    const title = [category, ...normalizedPath].join('/');

    return {
        category,
        title,
        description: `${normalizedPath.at(-1) ?? 'Компонент'} — интерактивный компонент Taiga UI для сборки интерфейсов. На странице собраны рабочий Playground, примеры использования, состояния и API с типами свойств.`,
        figmaUrl: figmaByRoute.get(page.route) ?? null,
        related: [],
    };
}
