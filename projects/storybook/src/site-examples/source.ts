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
                        () => 'template: ' + JSON.stringify(template),
                    )
                    .replace(
                        /styleUrl: '[^']+'/u,
                        () => 'styles: [' + JSON.stringify(styles) + ']',
                    ),
            },
        },
    };
}
