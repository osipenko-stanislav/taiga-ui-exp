import {parseTemplate} from '@angular/compiler';
import ts from 'typescript';

import descriptions from '../src/docs/property-descriptions.json' with {type: 'json'};

// The demo page exposes some fields under different names or types than the actual bindings.
const corrections = {
    'charts-axes.verticalLinesHandle': {name: 'verticalLinesHandler'},
    'components-itemswithmore.side': {type: "'start' | 'end'"},
    'form-inputs-inputphoneinternational.countryIsoCode': {type: 'TuiCountryIsoCode'},
};

function initialValues(source) {
    const file = ts.createSourceFile('index.ts', source, ts.ScriptTarget.Latest, true);
    const fields = new Map();

    for (const component of file.statements.filter(ts.isClassDeclaration)) {
        for (const field of component.members.filter(ts.isPropertyDeclaration)) {
            if (field.initializer) {
                fields.set(field.name.getText(), field.initializer);
            }
        }
    }

    return fields;
}

// Read only literal initializers, never run demo code during catalog generation.
function literal(node, fields) {
    if (!node) {
        return '—';
    }

    if (ts.isAsExpression(node) || ts.isNonNullExpression(node) || ts.isParenthesizedExpression(node)) {
        return literal(node.expression, fields);
    }

    if (ts.isCallExpression(node) && node.expression.getText() === 'signal') {
        return literal(node.arguments[0], fields);
    }

    if (ts.isElementAccessExpression(node) && ts.isNumericLiteral(node.argumentExpression)) {
        const name = node.expression.getText().replace(/^this\./, '');
        const initializer = fields.get(name);
        const array = initializer && ts.isAsExpression(initializer) ? initializer.expression : initializer;

        if (array && ts.isArrayLiteralExpression(array)) {
            return literal(array.elements[Number(node.argumentExpression.text)], new Map());
        }
    }

    const text = node.getText();

    return ts.isLiteralExpression(node) || /^(true|false|null|undefined|[-+]?\d+|\[\])$/.test(text) ? text : '—';
}

export function demoApi(id, template, source) {
    const fields = initialValues(source);
    const rows = new Map();

    function visit(node) {
        if (node.name === 'tr' && node.attributes.some(({name}) => name === 'tuiDocAPIItem')) {
            const attributes = Object.fromEntries(node.attributes.map(({name, value}) => [name, value]));
            const name = attributes.name.replace(/^[[(]+|[\])]+$/g, '');
            const key = id + '.' + name;
            const field = node.inputs.find((input) => input.name === 'value')?.value.source;
            const description = descriptions[key] ?? descriptions[name];

            if (!description) {
                throw new Error('Missing API description for ' + key);
            }

            rows.set(attributes.name, {
                name: attributes.name.startsWith('(') ? attributes.name : name,
                type: attributes.type,
                defaultValue: literal(fields.get(field), fields),
                description,
                ...corrections[key],
            });
        }

        node.children?.forEach(visit);
    }

    parseTemplate(template, 'index.html').nodes.forEach(visit);

    return [...rows.values()];
}

export function inlineExample(source) {
    const file = ts.createSourceFile('index.ts', source, ts.ScriptTarget.Latest, true);
    let html = '';

    function visit(node) {
        if (
            ts.isPropertyAssignment(node) &&
            node.name.getText() === 'template' &&
            ts.isStringLiteralLike(node.initializer)
        ) {
            html = node.initializer.text;
        }

        ts.forEachChild(node, visit);
    }

    visit(file);

    return html;
}
