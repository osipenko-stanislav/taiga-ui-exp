import {defineConfig} from '@playwright/test';

export default defineConfig({
    webServer: process.env['STORYBOOK_URL']
        ? undefined
        : {
              command: 'npm run storybook -- --ci',
              cwd: '../..',
              url: 'http://127.0.0.1:6006/index.json',
              reuseExistingServer: true,
              timeout: 180_000,
          },
    testDir: './tests',
    outputDir: './tests-results',
    reporter: 'list',
    workers: 1,
    expect: {
        toHaveScreenshot: {
            animations: 'disabled',
            caret: 'hide',
            comparator: 'pixelmatch',
            maxDiffPixelRatio: 0.005,
        },
    },
    use: {
        baseURL: process.env['STORYBOOK_URL'] ?? 'http://127.0.0.1:6006',
        channel: 'chrome',
        headless: true,
    },
});
