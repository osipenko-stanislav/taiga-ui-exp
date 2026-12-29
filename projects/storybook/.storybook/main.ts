import {type StorybookConfig} from '@storybook/angular';
import {resolve} from 'node:path';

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
    stories: [
        '../src/catalog/**/*.stories.ts',
        '../src/badge/**/*.stories.ts',
        '../src/brand-colors/**/*.stories.ts',
        '../src/button/**/*.stories.ts',
        '../src/checkbox/**/*.stories.ts',
        '../src/color-mapping/**/*.stories.ts',
        '../src/control-typography/**/*.stories.ts',
        '../src/directives/**/*.stories.ts',
        '../src/foundations/**/*.stories.ts',
        '../src/getting-started/**/*.stories.ts',
        '../src/otus-dimensions/**/*.stories.ts',
        '../src/otus-navigation/**/*.stories.ts',
        '../src/otus-tabs/**/*.stories.ts',
        '../src/overview-system/**/*.stories.ts',
        '../src/site-examples/**/*.stories.ts',
        '../src/textfield/**/*.stories.ts',
    ],
    addons: ['@storybook/addon-docs'],
    framework: {name: '@storybook/angular', options: {}},
    staticDirs: [
        {
            from: '../../../node_modules/@taiga-ui/design-tokens/icons/flags',
            to: '/assets/taiga-ui/icons/flags',
        },
        {from: '../../icons/src', to: '/assets/taiga-ui/icons'},
        {from: '../../../node_modules/@taiga-ui/icons/src', to: '/assets/taiga-ui/icons'},
        {from: '../src/site-examples/assets', to: '/assets/univer-site'},
    ],
    core: {disableTelemetry: true},
    managerHead: (head) => `${head}${storyRedirects}
        <style>
            .sb-bar button:hover,
            .sb-bar [role='button']:hover {
                color: #141414 !important;
            }
            .sb-bar button:hover svg,
            .sb-bar [role='button']:hover svg {
                color: currentColor !important;
            }
        </style>`,
    previewHead: (head) =>
        `${head}${storyRedirects}<base href="${process.env['STORYBOOK_BASE_HREF'] ?? '/'}" />`,
    webpackFinal: (configuration) => {
        configuration.resolve ??= {};
        configuration.resolve.alias = {
            ...configuration.resolve.alias,
            '@otus-ui/core': resolve(process.cwd(), 'dist/otus-ui'),
        };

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
