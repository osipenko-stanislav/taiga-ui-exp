import assert from 'node:assert/strict';
import {test} from 'node:test';

import ts from 'typescript';

import {pagePreviews, previewSource} from './page-previews.mjs';

test('typography gallery includes named typeface tabs without template wrappers', () => {
    const template =
        '<tui-doc-page>@for (tab of tabs; track tab) {<ng-template [pageTab]="tab"><p>Medeo</p></ng-template>}<ng-template pageTab="CU Serif"><p>CU Serif</p></ng-template></tui-doc-page>';
    const [gallery] = pagePreviews(template, {directory: '/demo/typography', route: '/typography'});

    assert.ok(gallery.template.includes('<p>Medeo</p>'));
    assert.ok(gallery.template.includes('<p>CU Serif</p>'));
    assert.ok(!gallery.template.includes('ng-template'));
});

test('Array-based API pages declare a zero-argument constructor for Angular JIT', () => {
    const source = previewSource(
        "export default class Page extends Array { protected value = 'Button'; }",
        '/project/demo/index.ts',
        '/project/stories/button.component.ts',
        '/project/stories/button.component.html',
    );
    const parsed = ts.createSourceFile('button.component.ts', source, ts.ScriptTarget.Latest, true);
    const page = parsed.statements.find(ts.isClassDeclaration);
    const constructor = page.members.find(ts.isConstructorDeclaration);

    assert.ok(constructor);
    assert.equal(constructor.parameters.length, 0);
    assert.match(constructor.getText(parsed), /super\(\)/);
});

test('preview extraction retains API controls and template references', () => {
    const template =
        '<tui-doc-page><ng-template pageTab><p>Documentation</p></ng-template><ng-template pageTab><tui-doc-demo><button #control [disabled]="control.disabled">Button</button></tui-doc-demo></ng-template></tui-doc-page>';
    const previews = pagePreviews(template, {directory: '/demo/button', route: '/components/button'});

    assert.equal(previews.length, 1);
    assert.ok(previews[0].template.includes('#control'));
    assert.ok(!previews[0].template.includes('Documentation'));
});

test('API preview extraction keeps only demo content and non-visual control context', () => {
    const template =
        '<tui-doc-page><ng-template pageTab><tui-doc-demo [control]="control"><ng-template><button>Run</button></ng-template></tui-doc-demo><table tuiDocAPI><tbody #controlDoc tuiDocControl></tbody></table></ng-template></tui-doc-page>';
    const [preview] = pagePreviews(template, {directory: '/demo/button', route: '/button'});

    assert.ok(preview.template.includes('<button>Run</button>'));
    assert.ok(!preview.template.includes('tui-doc-demo'));
    assert.ok(!preview.template.includes('tuiDocAPI'));
    assert.ok(!preview.template.includes('<table'));
    assert.ok(preview.template.includes('<div #controlDoc tuiDocControl context="true"></div>'));
});
