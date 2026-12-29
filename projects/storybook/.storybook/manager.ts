import {addons} from 'storybook/manager-api';
import {create} from 'storybook/theming';

addons.setConfig({
    theme: create({
        base: 'light',
        brandTitle: 'OTUS',
        brandUrl: './',
        colorPrimary: '#141414',
        colorSecondary: '#141414',
        appBg: '#ffffff',
        appContentBg: '#ffffff',
        appBorderColor: 'rgba(19, 19, 21, 0.1)',
        textColor: '#141414',
        textInverseColor: '#ffffff',
        barBg: '#ffffff',
        barTextColor: '#4c4d4f',
        barSelectedColor: '#141414',
        barHoverColor: 'rgba(19, 19, 21, 0.06)',
        fontBase:
            'Medeo, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontCode: 'SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
    }),
});
