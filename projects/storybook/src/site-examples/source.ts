// The ! prefix on ?otus-source imports skips compilation while retaining Webpack's asset/source rule.
function literal(source: string): string {
    return (
        '`' +
        source.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${') +
        '`'
    );
}

export function exampleSource(
    component: string,
    template: string,
    styles: string,
): Record<string, unknown> {
    return {
        docs: {
            source: {
                language: 'typescript',
                code: component
                    .replace(
                        /templateUrl: '[^']+'/u,
                        () => 'template: ' + literal(template),
                    )
                    .replace(
                        /styleUrl: '[^']+'/u,
                        () => 'styles: [' + literal(styles) + ']',
                    ),
            },
        },
    };
}
