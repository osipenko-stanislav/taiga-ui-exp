import {type StorybookConfig} from '@storybook/angular';

// Preserve shared links when Storybook pages move or merge.
const storyRedirects = `<script>
    const pageUrl = new URL(window.location.href);
    const redirects = {
        'documentation-styles-colors-otus-tokens--table': 'documentation-styles-colors-taiga-to-otus-mapping--table',
        'navigation-student-navigation-otus-experimental--desktop': 'navigation-otus-experiment--student',
        'components-buttons-button--docs': 'components-button--docs'
    };
    const storyPath = pageUrl.searchParams.get('path');
    const isStoryPath = storyPath?.startsWith('/story/');
    const isDocsPath = storyPath?.startsWith('/docs/');
    const oldId = isStoryPath
        ? storyPath.slice(7)
        : isDocsPath
          ? storyPath.slice(6)
          : pageUrl.searchParams.get('id');
    const newId = Object.hasOwn(redirects, oldId) ? redirects[oldId] : null;
    if (newId) {
        pageUrl.searchParams.set(
            storyPath ? 'path' : 'id',
            isStoryPath ? '/story/' + newId : isDocsPath ? '/docs/' + newId : newId,
        );
        window.location.replace(pageUrl.href);
    }
</script>`;

const config: StorybookConfig = {
    stories: ['../src/**/*.stories.ts'],
    addons: ['@storybook/addon-docs'],
    framework: {name: '@storybook/angular', options: {}},
    staticDirs: [
        {
            from: '../../../node_modules/@taiga-ui/design-tokens/icons/flags',
            to: '/assets/taiga-ui/icons/flags',
        },
        {from: '../../icons/src', to: '/assets/taiga-ui/icons'},
        {from: '../../demo/src/assets', to: '/assets'},
        {from: '../src/site-examples/assets', to: '/assets/univer-site'},
    ],
    core: {disableTelemetry: true},
    managerHead: (head) =>
        `${head}${storyRedirects}<style>
            /* Carbon-style sidebar: one docs entry per component; hide variant stories.
               Story leaves carry href, group/category nodes do not. */
            #storybook-explorer-tree [href]:not([id$="--docs"]):not([id$="--all"]) {
                display: none;
            }
        </style>`,
    previewHead: (head) =>
        `${head}${storyRedirects}<base href="${process.env['STORYBOOK_BASE_HREF'] ?? '/'}" />`,
    webpackFinal: (configuration) => {
        configuration.module ??= {rules: []};
        configuration.module.rules ??= [];
        configuration.module.rules.push({
            test: /\.svg$/,
            issuer: /\.ts$/,
            type: 'asset/source',
        });

        configuration.module.rules.push({
            resourceQuery: /otus-source/,
            type: 'asset/source',
        });

        return configuration;
    },
};

export default config;
