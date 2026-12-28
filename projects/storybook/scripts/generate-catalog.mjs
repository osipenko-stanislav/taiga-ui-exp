import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../../../', import.meta.url));
const catalogRoot = path.join(root, 'projects/storybook/src/catalog');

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

const catalogFiles = await files(catalogRoot);
const stories = catalogFiles.filter((filename) => filename.endsWith('.stories.ts'));
const examples = catalogFiles.filter((filename) => filename.endsWith('.component.ts') && filename.includes('example'));

if (stories.length !== 199 || examples.length !== 794) {
    throw new Error(
        `Invalid local Storybook catalog. Expected 199 stories and 794 examples, got ${stories.length} and ${examples.length}.`,
    );
}

for (const filename of catalogFiles.filter((file) => file.endsWith('.ts'))) {
    const source = await readFile(filename, 'utf8');

    if (/^import[\s\S]*from ['"](?:@demo\/|(?:\.\/|\.\.\/)+demo)/mu.test(source)) {
        throw new Error(`Forbidden local demo dependency in ${path.relative(root, filename)}`);
    }
}

console.log(`Validated local catalog: ${examples.length} examples in ${stories.length} stories.`);
