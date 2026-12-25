type Args = Readonly<Record<string, unknown>>;

export interface StorySource {
    readonly code: string;
    readonly language: 'typescript' | 'html';
}

function escapeHtml(text: string): string {
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('"', '&quot;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;');
}

function attribute(name: string, value: unknown): string {
    if (typeof value === 'string') {
        return ` ${name}="${escapeHtml(value)}"`;
    }

    return ` [${name}]="${escapeHtml(JSON.stringify(value))}"`;
}

function buttonMarkup(args: Args): string {
    let attributes = '';

    if (args.appearance && args.appearance !== 'primary') {
        attributes += attribute('appearance', args.appearance);
    }
    if (args.size && args.size !== 'l') {
        attributes += attribute('size', args.size);
    }
    if (args.disabled) {
        attributes += ' disabled';
    }
    if (args.loading) {
        attributes += ' [loading]="true"';
    }
    for (const name of ['iconStart', 'iconEnd']) {
        if (args[name]) {
            attributes += attribute(name, args[name]);
        }
    }
    if (args.state != null) {
        attributes += attribute('tuiAppearanceState', args.state);
    }
    if (args.focus != null) {
        attributes += attribute('tuiAppearanceFocus', args.focus);
    }

    return `<button tuiButton type="button"${attributes}>${escapeHtml(String(args.label ?? ''))}</button>`;
}

export function storySource(
    id: string,
    args: Args,
    source?: {code?: unknown; language?: string},
    selector?: string,
): StorySource | null {
    const code = typeof source?.code === 'string' ? source.code.trim() : '';
    const language = source?.language === 'typescript' ? 'typescript' : 'html';

    if (selector) {
        const attributes = Object.entries(args)
            .filter(([, value]) => value !== undefined && typeof value !== 'function')
            .map(([name, value]) => attribute(name, value))
            .join('');
        const usage = `<${selector}${attributes} />`;

        // Composition stories share an implementation but use different Angular inputs.
        if (code && language === 'typescript') {
            return {language, code: `// ${usage}\n\n${code}`};
        }

        if (!code) {
            return {language: 'html', code: usage};
        }
    }

    if (code) {
        return {code, language};
    }

    return id === 'components-button'
        ? {code: buttonMarkup(args), language: 'html'}
        : null;
}
