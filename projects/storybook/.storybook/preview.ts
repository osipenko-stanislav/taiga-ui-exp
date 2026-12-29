import {provideHttpClient, withFetch} from '@angular/common/http';
import {inject, provideExperimentalZonelessChangeDetection} from '@angular/core';
import {provideRouter, withDisabledInitialNavigation} from '@angular/router';
import {
    applicationConfig,
    componentWrapperDecorator,
    moduleMetadata,
    type Preview,
} from '@storybook/angular';
import {provideTaiga, TUI_ASSETS_PATH, TUI_ICON_RESOLVER} from '@taiga-ui/core';
import {TUI_POPOUT_CONFIG} from '@taiga-ui/experimental';
import {
    TUI_DEFAULT_LANGUAGE,
    TUI_ENGLISH_LANGUAGE,
    TUI_LANGUAGE_STORAGE_KEY,
    tuiLanguageSwitcher,
} from '@taiga-ui/i18n';
import {provideHighlightOptions} from 'ngx-highlightjs';
import {provideOtusMotion, tuiResolveOtusIcon} from '@otus-ui/core';

import {OtusDocsContainer} from '../src/docs/otus-docs-container';
import {OtusDocsPage} from '../src/docs/otus-docs-page';
import {loadStorybookLanguage} from '../src/example/languages';
import {STORYBOOK_ROUTES} from '../src/example/routes';
import {TuiStorybookRoot} from '../src/root/root.component';

const preview: Preview = {
    decorators: [
        moduleMetadata({imports: [TuiStorybookRoot]}),
        applicationConfig({
            providers: [
                provideExperimentalZonelessChangeDetection(),
                provideHttpClient(withFetch()),
                provideHighlightOptions({
                    fullLibraryLoader: async () => import('highlight.js'),
                }),
                provideRouter(STORYBOOK_ROUTES, withDisabledInitialNavigation()),
                provideTaiga({mode: 'light'}),
                {
                    provide: TUI_ICON_RESOLVER,
                    useFactory: () => {
                        const path = inject(TUI_ASSETS_PATH);

                        return (icon: string) => tuiResolveOtusIcon(icon, path);
                    },
                },
                provideOtusMotion({level: 'medium'}),
                {provide: TUI_DEFAULT_LANGUAGE, useValue: TUI_ENGLISH_LANGUAGE},
                {
                    provide: TUI_LANGUAGE_STORAGE_KEY,
                    useValue: 'storybookLanguage',
                },
                tuiLanguageSwitcher(loadStorybookLanguage),
                {
                    provide: TUI_POPOUT_CONFIG,
                    useValue: {providers: [provideExperimentalZonelessChangeDetection()]},
                },
            ],
        }),
        componentWrapperDecorator(TuiStorybookRoot, ({globals}) => ({
            theme: globals.theme,
            brand: globals.brand,
            motion: globals.motion,
            breakpoint:
                globals.viewport?.value === 'otus-mobile'
                    ? 'otus-mobile'
                    : 'otus-desktop',
        })),
    ],
    initialGlobals: {
        theme: 'light',
        brand: 'otus-tech',
        motion: 'medium',
        viewport: {value: 'otus-desktop', isRotated: false},
    },
    globalTypes: {
        brand: {
            description: 'Школа',
            toolbar: {
                title: 'Школа',
                icon: 'flag',
                items: [
                    {value: 'otus-university', title: 'otus-university'},
                    {value: 'otus-tech', title: 'otus-tech'},
                    {value: 'otus-design', title: 'otus-design'},
                    {value: 'otus-nature', title: 'otus-nature'},
                    {value: 'otus-business', title: 'otus-business'},
                ],
                dynamicTitle: true,
            },
        },
        motion: {
            description: 'Интенсивность анимации Otus',
            toolbar: {
                title: 'Motion',
                icon: 'play',
                items: [
                    {value: 'minimal', title: 'Minimal'},
                    {value: 'medium', title: 'Medium'},
                    {value: 'expressive', title: 'Expressive'},
                    {value: 'none', title: 'None'},
                ],
                dynamicTitle: true,
            },
        },
        theme: {
            description: 'Тема Taiga UI, включая выпадающие меню и портальные подсказки',
            toolbar: {
                title: 'Тема',
                icon: 'circlehollow',
                items: [
                    {value: 'light', title: 'Светлая'},
                    {value: 'dark', title: 'Тёмная'},
                ],
                dynamicTitle: true,
            },
        },
    },
    parameters: {
        docs: {
            page: OtusDocsPage,
            container: OtusDocsContainer,
            canvas: {
                layout: 'padded',
                story: {height: 'auto'},
                withToolbar: false,
            },
        },
        viewport: {
            options: {
                'otus-mobile': {
                    name: 'otus-mobile',
                    styles: {width: '390px', height: '844px'},
                    type: 'mobile',
                },
                'otus-desktop': {
                    name: 'otus-desktop',
                    styles: {width: '100%', height: '100%'},
                    type: 'desktop',
                },
            },
        },
        controls: {expanded: true},
        backgrounds: {disable: true},
        layout: 'fullscreen',
        options: {
            storySort: {
                order: [
                    'Начало работы',
                    'Обзор системы',
                    'Основы',
                    'Directives',
                    ['Overview', 'Motion'],
                    'Компоненты',
                    'Паттерны',
                    'Эксперименты',
                ],
                method: 'alphabetical',
            },
        },
    },
};

export default preview;
