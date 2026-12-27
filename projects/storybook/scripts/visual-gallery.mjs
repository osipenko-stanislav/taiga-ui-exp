import {mkdir, readdir, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const snapshotRoot = path.join(root, 'projects/storybook/tests');
const outputDirectory = path.join(root, 'projects/storybook/visual-review');
const coverageDirectory = path.join(outputDirectory, 'badge-coverage');
const outputFile = path.join(outputDirectory, 'index.html');

async function files(directory) {
    const entries = await readdir(directory, {withFileTypes: true});
    const nested = await Promise.all(
        entries.map((entry) => {
            const filename = path.join(directory, entry.name);

            return entry.isDirectory() ? files(filename) : [filename];
        }),
    );

    return nested.flat();
}

const screenshots = (await files(snapshotRoot))
    .filter((filename) => filename.endsWith('.png') && filename.includes('-snapshots'))
    .sort();
const coverageScreenshots = (await files(coverageDirectory)).filter((filename) => filename.endsWith('.png')).sort();
const groups = new Map();

for (const filename of screenshots) {
    const relative = path.relative(outputDirectory, filename).replaceAll(path.sep, '/');
    const name = path.basename(filename, '.png').replace(/-darwin$/, '');
    const parts = name.split('-');
    const viewport = parts.pop() ?? 'unknown';
    const theme = parts.pop() ?? 'unknown';
    const component = parts.shift() ?? 'other';
    const state = parts.join('-') || 'default';
    const componentGroup = groups.get(component) ?? new Map();
    const stateGroup = componentGroup.get(state) ?? [];

    stateGroup.push({filename: relative, name, theme, viewport});
    componentGroup.set(state, stateGroup);
    groups.set(component, componentGroup);
}

const cards = [...groups.entries()]
    .map(
        ([component, states]) => `
        <section>
            <h2>${component}</h2>
            ${[...states.entries()]
                .map(
                    ([state, entries]) => `
                <h3>${state}</h3>
                <div class="grid">
                    ${entries
                        .map(
                            ({filename, name, theme, viewport}) => `
                        <figure>
                            <figcaption>${theme} · ${viewport}</figcaption>
                            <a href="${filename}"><img src="${filename}" alt="${name}" loading="lazy"></a>
                        </figure>`,
                        )
                        .join('')}
                </div>`,
                )
                .join('')}
        </section>`,
    )
    .join('');

const coverageCards = coverageScreenshots.length
    ? `
        <section>
            <h2>badge · expanded capture coverage</h2>
            <p>Preliminary composition and Docs viewport captures after scrolling to each section. These images are not approved visual baselines. Geometry checks separately report children that leave their preview boundary.</p>
            <div class="grid">
                ${coverageScreenshots
                    .map((filename) => {
                        const relative = path.relative(outputDirectory, filename).replaceAll(path.sep, '/');
                        const name = path.basename(filename, '.png');

                        return `
                    <figure>
                        <figcaption>${name}</figcaption>
                        <a href="${relative}"><img src="${relative}" alt="${name}" loading="lazy"></a>
                    </figure>`;
                    })
                    .join('')}
            </div>
        </section>`
    : '';

await mkdir(outputDirectory, {recursive: true});
await writeFile(
    outputFile,
    `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>OTUS Storybook visual review</title>
    <style>
        :root { color-scheme: light; font: 14px/1.4 system-ui, sans-serif; background: #f6f6f7; color: #17171a; }
        body { max-width: 1440px; margin: 0 auto; padding: 32px; }
        header { margin-bottom: 32px; }
        .status { padding: 12px 16px; border: 1px solid #d9a441; border-radius: 8px; background: #fff8e5; }
        section { margin: 32px 0; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
        figure { margin: 0; padding: 12px; border: 1px solid #dddde2; border-radius: 10px; background: white; }
        figcaption { margin-bottom: 8px; font-weight: 600; word-break: break-word; }
        img { display: block; max-width: 100%; height: auto; border: 1px solid #eeeef0; }
    </style>
</head>
<body>
    <header>
        <h1>OTUS Storybook visual review</h1>
        <p class="status">Preliminary screenshots for manual review. These images are not approved visual baselines.</p>
        <p>Generated from Playwright snapshots and expanded Badge pilot captures. Groups are organized by component, state, theme, and viewport.</p>
    </header>
    ${cards || '<p>No screenshots found. Run the visual tests with snapshot updates first.</p>'}
    ${coverageCards}
</body>
</html>
`,
);

process.stdout.write(
    `Generated ${screenshots.length} snapshot entries and ${coverageScreenshots.length} coverage entries at ${path.relative(root, outputFile)}\n`,
);
