import {mkdir, readdir, readFile, rm, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

import {format, resolveConfig} from 'prettier';
import {storyNameFromExport, toId} from 'storybook/internal/csf';
import ts from 'typescript';

import {generateOtusColors} from '../../styles/scripts/generate-otus-colors.mjs';
import {generateOtusMotion} from '../../styles/scripts/generate-otus-motion.mjs';
import docsCopy from '../src/docs/catalog-copy.json' with {type: 'json'};
import {demoApi, inlineExample} from './docs-api.mjs';
import {pageMetadata} from './catalog-metadata.mjs';
import {readNavigation} from './catalog-navigation.mjs';
import {pagePreviews, previewSource} from './page-previews.mjs';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const storyRoot = path.join(root, 'projects/storybook/src');
const generatedRoot = path.join(storyRoot, 'catalog');
const pagesRoot = path.join(root, 'projects/demo/src/pages');
const generatedFiles = new Set();
const otusColorMapping = await generateOtusColors(root);
const otusMotionMapping = await generateOtusMotion(root);
const quote = (value) => JSON.stringify(value);
const controlType = (type, options = []) => {
    if (type === 'boolean') {
        return 'boolean';
    }

    if (/number|integer/.test(type)) {
        return 'number';
    }

    if (/string/.test(type) && !/\|/.test(type)) {
        return 'text';
    }

    return options.length || /['"`].+['"`]/.test(type) ? 'select' : null;
};

function literalOptions(source, expression) {
    if (!expression) {
        return [];
    }

    const node = ts.createSourceFile('index.ts', source, ts.ScriptTarget.Latest, true);
    let options = [];

    function visit(child) {
        if (
            ts.isPropertyDeclaration(child) &&
            child.name.getText(node) === expression &&
            child.initializer &&
            ts.isArrayLiteralExpression(child.initializer)
        ) {
            options = child.initializer.elements.flatMap((element) => {
                if (ts.isStringLiteral(element) || ts.isNumericLiteral(element)) {
                    return [element.text];
                }

                if (element.kind === ts.SyntaxKind.TrueKeyword) {
                    return [true];
                }

                if (element.kind === ts.SyntaxKind.FalseKeyword) {
                    return [false];
                }

                if (element.kind === ts.SyntaxKind.NullKeyword) {
                    return [null];
                }

                return [];
            });
        }

        ts.forEachChild(child, visit);
    }

    visit(node);

    return options;
}

function typeOptions(type) {
    return [...type.matchAll(/['"]([^'"]+)['"]/g)].map(([, value]) => value);
}
const stylePageTitles = new Map([
    ['/breakpoints', ['Основы', 'Сетка/Брейкпоинты']],
    ['/colors', ['Основы', 'Цвета/Семантические цвета']],
    ['/shadows', ['Основы', 'Эффекты/Тени']],
    ['/typography', ['Основы', 'Типографика/Текстовые стили']],
]);

async function files(directory) {
    const entries = await readdir(directory, {withFileTypes: true});
    const nested = await Promise.all(
        entries.map((entry) => {
            const filename = path.join(directory, entry.name);

            return entry.isDirectory() ? files(filename) : [filename];
        }),
    );

    return nested.flat().sort();
}

async function readOptional(filename) {
    try {
        return await readFile(filename, 'utf8');
    } catch (error) {
        if (error.code !== 'ENOENT') {
            throw error;
        }

        return '';
    }
}

async function writeGenerated(filename, contents) {
    const formatting = await resolveConfig(filename);
    const formatted = await format(contents, {...formatting, filepath: filename});

    generatedFiles.add(filename);

    if ((await readOptional(filename)) !== formatted) {
        await writeFile(filename, formatted);
    }
}

async function writeMissing(filename, contents) {
    const existing = await readOptional(filename);

    generatedFiles.add(filename);

    if (existing) {
        return existing;
    }

    const formatting = await resolveConfig(filename);
    const formatted = await format(contents, {...formatting, filepath: filename});

    await writeFile(filename, formatted);

    return formatted;
}

function exampleSource(filename, source, htmlFile) {
    const relative = filename.split('/projects/')[1];
    let transformed = source
        .replaceAll("from '@demo/emulate/change-detection'", "from '../example/compat'")
        .replaceAll("from '@demo/emulate/encapsulation'", "from '../example/compat'")
        .replaceAll("from '@demo/routes'", "from '../example/compat'")
        .replaceAll("from '@demo/utils'", "from '../example/demo-utils'")
        .replaceAll("templateUrl: './index.html'", `templateUrl: './${path.basename(htmlFile)}'`);

    return `// Generated from ${relative}. Edit the demo source instead.\n${transformed}`;
}

function exampleNames(source) {
    const node = ts.createSourceFile('index.ts', source, ts.ScriptTarget.Latest, true);
    let names = [];

    function visit(child) {
        if (
            ts.isPropertyDeclaration(child) &&
            child.name.getText(node) === 'examples' &&
            child.initializer &&
            ts.isArrayLiteralExpression(child.initializer)
        ) {
            names = child.initializer.elements.map((element) => (ts.isStringLiteral(element) ? element.text : ''));
        }

        ts.forEachChild(child, visit);
    }

    visit(node);

    return names;
}

await mkdir(generatedRoot, {recursive: true});

const previousFiles = await files(generatedRoot);

const examples = (await files(pagesRoot)).filter((filename) => /\/(?:examples\/)?\d+\/index\.ts$/.test(filename));
const groups = new Map();

for (const filename of examples) {
    const group = filename.replace(/\/(?:examples\/)?\d+\/index\.ts$/, '');
    const entries = groups.get(group) ?? [];

    entries.push(filename);
    groups.set(group, entries);
}

const navigation = await readNavigation(root);
const catalog = [];
let previewCount = 0;

for (const page of navigation.filter(
    (page) => page.directory && !['/components/badge', '/components/button'].includes(page.route),
)) {
    const group = page.directory;
    const relative = path.relative(pagesRoot, group);
    const template = await readOptional(path.join(group, 'index.html'));
    const source = await readOptional(path.join(group, 'index.ts'));
    const id = toId(page.path.join('/'));
    const metadata = pageMetadata(page);
    const copy = docsCopy[id];
    const title = stylePageTitles.has(page.route) ? stylePageTitles.get(page.route).join('/') : metadata.title;
    const names = exampleNames(source);
    const definitions = [];
    const previewDefinitions = pagePreviews(template, page);
    const entries = groups.get(group) ?? [];

    entries.sort((a, b) => Number(path.basename(path.dirname(a))) - Number(path.basename(path.dirname(b))));

    for (const preview of previewDefinitions) {
        const stem = `${relative.replaceAll(path.sep, '-')}-${preview.exportName.toLowerCase()}`;
        const componentFile = path.join(generatedRoot, `${stem}.component.ts`);
        const htmlFile = path.join(generatedRoot, `${stem}.component.html`);
        const previewHtml = await writeMissing(htmlFile, preview.template);

        await writeMissing(
            componentFile,
            previewSource(source, path.join(group, 'index.ts'), componentFile, htmlFile),
        );
        definitions.push({
            name: preview.name,
            exportName: preview.exportName,
            importPath: `./${stem}.component`,
            html: previewHtml || preview.code || preview.template,
            source: path.relative(root, path.join(group, 'index.ts')),
            kind: preview.exportName === 'ApiPreview' ? 'api' : 'gallery',
            sections:
                preview.exportName === 'ApiPreview' ? ['overview', 'api', 'variations'] : ['overview', 'variations'],
            controls: preview.controls ?? [],
            events: preview.events ?? [],
            previewHtml,
        });
    }

    for (const filename of entries) {
        const number = Number(path.basename(path.dirname(filename)));
        const stem = `${relative.replaceAll(path.sep, '-')}-example${number}`;
        const componentFile = path.join(generatedRoot, `${stem}.component.ts`);
        const htmlFile = path.join(generatedRoot, `${stem}.component.html`);
        const demoHtml =
            (await readOptional(filename.replace(/\.ts$/, '.html'))) ||
            inlineExample(await readFile(filename, 'utf8'));
        const existingComponent = await writeMissing(
            componentFile,
            exampleSource(filename, await readFile(filename, 'utf8'), htmlFile),
        );

        await writeMissing(htmlFile, demoHtml);
        definitions.push({
            name: names[number - 1] || `Example ${number}`,
            exportName: `Example${number}`,
            importPath: `./${stem}.component`,
            html: existingComponent ? demoHtml : demoHtml,
            source: path.relative(root, filename),
            kind: 'example',
            sections: ['overview', 'variations'],
            controls: [],
        });
    }

    if (
        definitions.length &&
        !definitions.some((definition) => definition.name === 'Playground') &&
        /^(?:components|directives|charts|layout|navigation)(?:\/|$)/.test(relative)
    ) {
        const firstExample = definitions[0];

        definitions.unshift({
            ...firstExample,
            name: 'Playground',
            exportName: 'Playground',
            kind: 'playground',
        });
    }

    if (!definitions.length) {
        continue;
    }

    const usageUrl = 'https://taiga-ui.dev' + page.route;
    const sourceUrl = 'https://github.com/taiga-family/taiga-ui/tree/main/' + path.relative(root, group);
    const docs = copy
        ? {
              description: copy.description,
              sections: [{title: 'Когда использовать', body: copy.usage}],
              api: copy.api ?? demoApi(id, template, source),
              sourceUrl,
              usageUrl,
              accessibilityUrl: 'https://www.w3.org/WAI/ARIA/apg/patterns/',
              references: [
                  {title: 'Примеры в Taiga UI', href: usageUrl},
                  {title: 'Исходники примеров', href: sourceUrl + '/index.ts'},
              ],
          }
        : {description: metadata.description};

    const hasEvents = definitions.some((definition) => definition.events?.length);
    const stories = definitions
        .map((definition) => {
            const controls = definition.controls
                .map((control) => {
                    const extractedOptions = literalOptions(source, control.items);
                    const options = extractedOptions.length ? extractedOptions : typeOptions(control.type);
                    const type = controlType(control.type, options);

                    if (!type) {
                        return null;
                    }

                    return `        ${control.property}: {control: ${quote(type)}${
                        type === 'select' && options.length ? `, options: ${quote(options)}` : ''
                    }, description: ${quote(control.type)}},`;
                })
                .filter(Boolean);
            const events = (definition.events ?? []).map(
                ({property, name}) => `        ${property}: {control: false, action: ${quote(name)}},`,
            );
            const eventArgs = (definition.events ?? []).map(({property}) => `        ${property}: fn(),`);

            return `export const ${definition.exportName}: Story = {
    name: ${quote(definition.name)},
    loaders: [async () => ({example: (await import(${quote(definition.importPath)})).default})],
    args: {
        pageTitle: ${quote(title.split('/').at(-1))},
        pageDescription: ${quote(metadata.description)},
        figmaUrl: ${quote(metadata.figmaUrl)},
        related: ${quote(metadata.related)},
        sections: ${quote(definition.sections)},
${eventArgs.join('\n')}
    },
${controls.length || events.length ? `    argTypes: {\n${[...controls, ...events].join('\n')}\n    },\n` : ''}
    parameters: {
        catalog: {source: ${quote(definition.source)}, kind: ${quote(definition.kind)}, route: ${quote(page.route)}},
        docs: ${quote({
            description: copy?.examples[definition.exportName]
                ? {story: copy.examples[definition.exportName]}
                : undefined,
            source: {code: definition.html, language: 'html'},
        })},
    },
};`;
        })
        .join('\n\n');

    const contents = `// Generated by projects/storybook/scripts/generate-catalog.mjs. Edit the demo sources instead.
import {type Meta, type StoryObj} from '@storybook/angular';
${hasEvents ? "import {fn} from 'storybook/test';" : ''}

import {TuiExampleStory} from '../example/example.component';

const meta = {
    id: ${quote(id)},
    title: ${quote(title)},
    component: TuiExampleStory,
    tags: ['autodocs'],
    parameters: {
        otus: ${quote({
            ...docs,
            figmaUrl: metadata.figmaUrl,
            related: [
                {title: 'Обзор системы', href: './?path=/story/обзор-системы--all'},
                {title: 'Начало работы', href: './?path=/story/начало-работы--all'},
            ],
        })},
    },
    render: (args, {loaded}) => ({props: {...args, example: loaded['example'], exampleInputs: args}}),
} satisfies Meta<TuiExampleStory>;

export default meta;

type Story = StoryObj<Record<string, unknown>>;

${stories}
`;

    const storyFile = path.join(generatedRoot, `${relative.replaceAll(path.sep, '-')}.stories.ts`);
    const existingStory = await readOptional(storyFile);
    const hasAllExports =
        existingStory &&
        definitions.every((definition) =>
            existingStory.includes(`export const ${definition.exportName}: Story`),
        );

    if (!hasAllExports) {
        await writeGenerated(storyFile, contents);
    } else {
        generatedFiles.add(storyFile);
    }

    catalog.push({
        title,
        examples: definitions.length,
        source: path.relative(root, group),
        storyId: toId(id, storyNameFromExport(definitions[0].exportName)),
        route: page.route,
        stories: definitions.map((definition) => ({
            id: toId(id, storyNameFromExport(definition.exportName)),
            kind: definition.kind,
            name: definition.name,
        })),
    });
    previewCount += definitions.length;
}

const imports = new Set();
const libraries = [
    'core',
    'kit',
    'layout',
    'addon-charts',
    'addon-commerce',
    'addon-mobile',
    'addon-table',
    'experimental',
    'legacy',
];

for (const library of libraries) {
    for (const filename of (await files(path.join(root, 'projects', library))).filter((file) => file.endsWith('.ts'))) {
        const source = await readFile(filename, 'utf8');

        for (const style of source.matchAll(/styles:\s*`([\s\S]*?)`/g)) {
            if (!style[1].includes('${TUI_VERSION}')) {
                continue;
            }

            for (const match of style[1].matchAll(/@import\s+['"]([^'"]+)['"]/g)) {
                const target = match[1].startsWith('.')
                    ? path.relative(storyRoot, path.resolve(path.dirname(filename), match[1]))
                    : match[1];

                imports.add(target);
            }
        }
    }
}

await writeGenerated(
    path.join(storyRoot, 'component-styles.less'),
    `// Generated from version-scoped component styles by scripts/generate-catalog.mjs.
[data-tui-version] {
${[...imports]
    .sort()
    .map((target) => `    @import '${target}';`)
    .join('\n')}
}
`,
);

const tokenSources = [
    ...(await files(path.join(root, 'projects/styles/mixins/theme'))),
    ...(await files(path.join(root, 'node_modules/@taiga-ui/design-tokens/palette'))).filter((file) =>
        file.endsWith('.css'),
    ),
];
const tokens = new Set();
const dimensions = [];

for (const token of Object.values(otusMotionMapping.aliases)) {
    tokens.add(token);
}

tokens.add('--otus-button-bg');
tokens.add('--otus-text-roll');

for (const filename of tokenSources) {
    const source = await readFile(filename, 'utf8');

    for (const match of source.matchAll(/(--otus-dimension-[\w-]+)\s*:\s*([\d.]+)rem/g)) {
        dimensions.push({name: match[1], rem: Number(match[2]), px: Number(match[2]) * 16});
    }

    for (const match of source.matchAll(/(--(?:tui|otus)-[\w-]+)\s*:/g)) {
        tokens.add(match[1]);
    }
}

function injectionTokenNames(declaration, node) {
    if (
        !declaration.initializer ||
        !/^(?:new InjectionToken|tuiCreateToken|tuiCreateOptions)/.test(declaration.initializer.getText(node))
    ) {
        return [];
    }

    const names = ts.isArrayBindingPattern(declaration.name)
        ? declaration.name.elements.filter(ts.isBindingElement).map((element) => element.name.getText(node))
        : [declaration.name.getText(node)];

    return names.filter((name) => name.startsWith('TUI_'));
}

function moduleTokens(source, library, filename) {
    const node = ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true);
    const tokens = [];

    for (const statement of node.statements) {
        if (
            !ts.isVariableStatement(statement) ||
            !statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)
        ) {
            continue;
        }

        for (const declaration of statement.declarationList.declarations) {
            for (const name of injectionTokenNames(declaration, node)) {
                tokens.push({name, package: library, source: path.relative(root, filename)});
            }
        }
    }

    return tokens;
}

const injectionTokens = [];

for (const library of ['cdk', ...libraries, 'i18n']) {
    for (const filename of (await files(path.join(root, 'projects', library))).filter(
        (file) => file.endsWith('.ts') && !/\.(?:spec|test)\.ts$/.test(file),
    )) {
        const source = await readFile(filename, 'utf8');

        injectionTokens.push(...moduleTokens(source, library, filename));
    }
}

const iconsRoot = path.join(root, 'projects/icons/src');
const icons = (await files(iconsRoot))
    .filter((filename) => filename.endsWith('.svg'))
    .map((filename) =>
        path
            .relative(iconsRoot, filename)
            .replace(/\.svg$/, '')
            .replaceAll(path.sep, '.'),
    );

const catalogFile = path.join(generatedRoot, 'catalog.ts');
const existingCatalog = await readOptional(catalogFile);
const catalogArray = `export const CATALOG = ${JSON.stringify(catalog, null, 4)} as const;`;

if (existingCatalog) {
    const updated = existingCatalog.replace(
        /export const CATALOG = [\s\S]*?\] as const;/,
        catalogArray,
    );

    generatedFiles.add(catalogFile);

    if (updated !== existingCatalog) {
        const formatting = await resolveConfig(catalogFile);
        const formatted = await format(updated, {...formatting, filepath: catalogFile});

        if (formatted !== existingCatalog) {
            await writeFile(catalogFile, formatted);
        }
    }
} else {
    await writeGenerated(
        catalogFile,
        `// Generated by scripts/generate-catalog.mjs.
${catalogArray}

export const OTUS_COLOR_MAPPING = ${JSON.stringify(otusColorMapping, null, 4)} as const;

export const OTUS_MOTION_MAPPING = ${JSON.stringify(otusMotionMapping, null, 4)} as const;

export const OTUS_DIMENSION_TOKENS = ${JSON.stringify(
            dimensions.sort((a, b) => a.px - b.px),
            null,
            4,
        )} as const;

export const STYLE_TOKENS = ${JSON.stringify([...tokens].sort(), null, 4)} as const;

export const INJECTION_TOKENS = ${JSON.stringify(
            injectionTokens.sort((a, b) => a.name.localeCompare(b.name)),
            null,
            4,
        )} as const;

export const ICON_NAMES = ${JSON.stringify(icons, null, 4)} as const;
`,
    );
}

process.stdout.write(
    `Generated ${previewCount} previews in ${catalog.length} navigation pages, ${imports.size} component style imports, ${tokens.size} CSS tokens and ${injectionTokens.length} injection tokens and ${icons.length} icons.\n`,
);
