/// <reference lib="es2022.intl" />
import {type EffectAnimation} from './effect-animation';

import {graphemes, measureGrapheme} from './motion-primitives';

export function animateLabel(
    run: EffectAnimation,
    kind: string,
    previous: string,
    priorBoxes: readonly DOMRect[],
): DOMRect[] {
    const host = run.host;
    // Plain labels only. Never mirror controls, rich markup or editable content.
    const nodes = Array.from(host.childNodes).filter(
        (node) => node.nodeType !== Node.COMMENT_NODE,
    );
    const node = nodes[0];
    if (
        nodes.length !== 1 ||
        !(node instanceof Text) ||
        !node.length ||
        host.isContentEditable
    )
        return [];

    const style = getComputedStyle(host);
    const color = style.color;
    const bounds = host.getBoundingClientRect();
    const layer = run.layer();
    layer.style.color = color;
    host.classList.add('otus-effect-mask-label');
    run.after(() => host.classList.remove('otus-effect-mask-label'));

    const range = host.ownerDocument.createRange();
    const old = Array.from(graphemes.segment(previous), (part) => part.segment);
    const parts = Array.from(graphemes.segment(node.data));
    const count = kind === 'swapping' ? Math.max(old.length, parts.length) : parts.length;
    const previousPositions = new Map<string, number[]>();
    old.forEach((letter, i) => {
        const positions = previousPositions.get(letter) ?? [];
        positions.push(i);
        previousPositions.set(letter, positions);
    });
    if (kind === 'counting') {
        const end = Number(node.data);
        if (!Number.isFinite(end)) {
            run.clear();
            return [];
        }
        const start = Number(previous) || 0;
        range.selectNodeContents(node);
        const box = range.getBoundingClientRect();
        layer.style.insetInlineStart = 'auto';
        layer.style.left = box.left - bounds.left - host.clientLeft + 'px';
        layer.style.top = box.top - bounds.top - host.clientTop + 'px';
        layer.style.lineHeight = box.height + 'px';
        const animation = run.play(layer, [{opacity: 1}, {opacity: 1}]);
        let frame = 0;
        const paint = (): void => {
            const progress = animation.effect?.getComputedTiming().progress ?? 0;
            layer.textContent = String(
                Math.round(start + (end - start) * Number(progress)),
            );
            frame = requestAnimationFrame(paint);
        };
        paint();
        run.after(() => cancelAnimationFrame(frame));
        return [];
    }

    const boxes = parts.map(({index, segment}) =>
        measureGrapheme(range, node, index, segment.length),
    );
    parts.forEach(({segment}, index) => {
        const box = boxes[index]!;
        const cell = document.createElement('span');
        Object.assign(cell.style, {
            position: 'absolute',
            overflow: 'hidden',
            whiteSpace: 'pre',
            left: box.left - bounds.left - host.clientLeft + host.scrollLeft + 'px',
            top: box.top - bounds.top - host.clientTop + host.scrollTop + 'px',
            width: box.width + 'px',
            height: box.height + 'px',
            lineHeight: box.height + 'px',
        });
        const glyph = document.createElement('span');
        glyph.style.display = 'block';
        glyph.textContent = segment;
        cell.append(glyph);
        layer.append(cell);
        const delay = run.delay(index, count);
        const timing = {
            delay:
                kind === 'splitting' && run.options.stagger === undefined
                    ? (run.options.delay ?? 0) +
                      (index / Math.max(1, parts.length - 1)) * run.duration * 0.4
                    : delay,
            fill: 'both',
        } as const;
        if (kind === 'typing' || kind === 'shimmering') cell.style.overflow = 'visible';
        switch (kind) {
            case 'shimmering':
                run.play(
                    glyph,
                    [{color}, {color: 'var(--otus-background-accent-2)'}, {color}],
                    {
                        ...timing,
                        delay:
                            (run.options.delay ?? 0) +
                            (run.duration * index) / parts.length,
                    },
                );
                break;
            case 'typing': {
                const interval = run.duration / parts.length;
                run.play(glyph, [{opacity: 0}, {opacity: 1}], {
                    delay: delay + index * interval,
                    duration: interval,
                    easing: 'steps(1, end)',
                });
                break;
            }
            case 'morphing': {
                const from = priorBoxes[previousPositions.get(segment)?.shift() ?? -1];
                cell.style.overflow = 'visible';
                run.play(
                    cell,
                    [
                        {
                            translate: from
                                ? from.left -
                                  box.left +
                                  'px ' +
                                  (from.top - box.top) +
                                  'px'
                                : '0 0',
                            filter: 'blur(3px)',
                            opacity: 0.2,
                        },
                        {translate: '0 0', filter: 'blur(0)', opacity: 1},
                    ],
                    timing,
                );
                break;
            }
            case 'splitting':
                cell.style.overflow = 'visible';
                run.play(
                    glyph,
                    [
                        {
                            translate: run.distance + 'px 0',
                            opacity: 0,
                        },
                        {translate: '0 0', opacity: 1},
                    ],
                    timing,
                );
                break;
            case 'scrolling-number':
                if (/\d/u.test(segment)) {
                    const digit = Number(segment);
                    const prior = old[index];
                    const start = prior && /\d/u.test(prior) ? Number(prior) : 0;
                    const steps = (digit - start + 10) % 10;
                    glyph.style.lineHeight = box.height + 'px';
                    glyph.textContent = Array.from(
                        {length: steps + 1},
                        (_, n) => (start + n) % 10,
                    ).join('\n');
                    run.play(
                        glyph,
                        [
                            {translate: '0 0'},
                            {translate: '0 -' + steps * box.height + 'px'},
                        ],
                        timing,
                    );
                }
                break;
            case 'sliding-number': {
                const prior = old[index];
                if (
                    prior === segment ||
                    !prior ||
                    !/\d/u.test(prior) ||
                    !/\d/u.test(segment)
                )
                    break;
                const start = Number(prior);
                const end = Number(segment);
                const delta = ((end - start + 15) % 10) - 5;
                const sign = Math.sign(delta);
                const steps = Math.abs(delta);
                // Keep each wheel in its own clipping cell; the original text still owns layout.
                glyph.textContent = Array.from(
                    {length: steps},
                    (_, i) => (start + sign * (i + 1) + 10) % 10,
                ).join('\n');
                if (sign < 0)
                    glyph.textContent = glyph.textContent
                        .split('\n')
                        .reverse()
                        .join('\n');
                glyph.style.lineHeight = box.height + 'px';
                const outgoing = document.createElement('span');
                outgoing.textContent = prior;
                Object.assign(outgoing.style, {position: 'absolute', inset: '0'});
                cell.append(outgoing);
                run.play(
                    glyph,
                    [
                        {
                            translate:
                                '0 ' +
                                (sign > 0 ? box.height : -steps * box.height) +
                                'px',
                        },
                        {
                            translate:
                                '0 ' + (sign > 0 ? -(steps - 1) * box.height : 0) + 'px',
                        },
                    ],
                    timing,
                );
                run.play(
                    outgoing,
                    [{translate: '0 0'}, {translate: '0 ' + -delta * box.height + 'px'}],
                    timing,
                );
                break;
            }
            case 'swapping': {
                if (old[index] !== segment) {
                    run.play(
                        glyph,
                        [
                            {translate: '0 0.5em', opacity: 0, filter: 'blur(2px)'},
                            {translate: '0 0', opacity: 1, filter: 'blur(0)'},
                        ],
                        timing,
                    );
                }
                break;
            }
        }
    });
    if (kind === 'swapping') {
        old.forEach((letter, index) => {
            const box = priorBoxes[index];
            if (!box || letter === parts[index]?.segment) return;
            const outgoing = host.ownerDocument.createElement('span');
            outgoing.textContent = letter;
            Object.assign(outgoing.style, {
                position: 'absolute',
                left: box.left - bounds.left - host.clientLeft + host.scrollLeft + 'px',
                top: box.top - bounds.top - host.clientTop + host.scrollTop + 'px',
                whiteSpace: 'pre',
                lineHeight: box.height + 'px',
            });
            layer.append(outgoing);
            run.play(
                outgoing,
                [
                    {translate: '0 0', opacity: 1, filter: 'blur(0)'},
                    {translate: '0 -0.5em', opacity: 0, filter: 'blur(2px)'},
                ],
                {
                    delay: run.delay(index, count),
                    duration: run.duration * 0.55,
                    fill: 'both',
                },
            );
        });
    }
    if (kind === 'morphing') {
        for (const [letter, indices] of previousPositions) {
            for (const index of indices) {
                const oldBox = priorBoxes[index];
                if (!oldBox) continue;
                const outgoing = document.createElement('span');
                outgoing.textContent = letter;
                Object.assign(outgoing.style, {
                    position: 'absolute',
                    left: oldBox.left - bounds.left + 'px',
                    top: oldBox.top - bounds.top + 'px',
                    lineHeight: oldBox.height + 'px',
                });
                layer.append(outgoing);
                run.play(
                    outgoing,
                    [
                        {opacity: 1, filter: 'blur(0)'},
                        {opacity: 0, filter: 'blur(3px)'},
                    ],
                    {duration: run.duration * 0.4, fill: 'both'},
                );
            }
        }
    }
    return boxes;
}
