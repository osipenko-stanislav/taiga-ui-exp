/// <reference lib="es2022.intl" />

export const graphemes = new Intl.Segmenter(undefined, {granularity: 'grapheme'});

// Range retains shaping, bidi order and the browser's actual line breaks.
export function measureGrapheme(
    range: Range,
    node: Text,
    offset: number,
    length: number,
): DOMRect {
    range.setStart(node, offset);
    range.setEnd(node, offset + length);
    return range.getBoundingClientRect();
}

// Coordinates in the host's scrolling padding box, shared by movable indicators.
export function measureMotionItem(host: HTMLElement, item: Element): DOMRect {
    const rect = item.getBoundingClientRect();
    const container = host.getBoundingClientRect();
    return new DOMRect(
        rect.left - container.left - host.clientLeft + host.scrollLeft,
        rect.top - container.top - host.clientTop + host.scrollTop,
        rect.width,
        rect.height,
    );
}

interface MotionLabel {
    readonly source: HTMLSpanElement;
    readonly letters: HTMLSpanElement;
    text: string;
}

export function paintSurface(host: HTMLElement, backdrop: HTMLElement): void {
    host.classList.add('t-motion-measure');
    const styles = host.ownerDocument.defaultView?.getComputedStyle(host);

    if (styles) {
        backdrop.style.background = styles.background;
        backdrop.style.boxShadow = styles.boxShadow;

        // Keep the host border box for layout. Inset shadows travel with the surface.
        const widths = [
            styles.borderTopWidth,
            styles.borderRightWidth,
            styles.borderBottomWidth,
            styles.borderLeftWidth,
        ];
        const bordered = widths.some((width) => width !== '0px');

        backdrop.style.borderColor = bordered ? styles.borderColor : '';
        backdrop.style.margin = bordered
            ? widths.map((width) => `-${width}`).join(' ')
            : '';
        host.classList.toggle('t-motion-bordered', bordered);
    }

    host.classList.remove('t-motion-measure');
}

export class MotionText {
    private readonly labels = new Map<Text, MotionLabel>();

    constructor(
        private readonly document: Document,
        private readonly resize: ResizeObserver,
    ) {}

    clear(): void {
        for (const {source} of this.labels.values()) {
            this.resize.unobserve(source);
            source.parentElement?.replaceWith(...Array.from(source.childNodes));
        }

        this.labels.clear();
    }

    update(host: HTMLElement, roll: boolean): void {
        const labels = this.labels;
        const walker = this.document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
        const nodes: Text[] = [];

        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const text = node as Text;

            if (
                text.data.trim() &&
                text.parentElement?.closest('[data-otus-motion-level]') === host &&
                !text.parentElement?.closest(
                    '[role="status"], [aria-hidden="true"], [contenteditable], svg, [role="img"], [hidden]',
                )
            ) {
                nodes.push(text);
            }
        }

        for (const [node, label] of labels) {
            if (!host.contains(node) || !node.data.trim()) {
                this.resize.unobserve(label.source);
                label.source.parentElement?.replaceWith(
                    ...Array.from(label.source.childNodes),
                );
                labels.delete(node);
            }
        }

        for (const node of nodes) {
            let label = labels.get(node);

            if (!label) {
                const wrapper = this.createSpan('t-motion-label');
                const source = this.createSpan('t-motion-source');
                const letters = this.createSpan('t-motion-letters');

                letters.setAttribute('aria-hidden', 'true');
                node.before(wrapper);
                source.append(node);
                wrapper.append(source, letters);
                label = {source, letters, text: ''};
                labels.set(node, label);
                this.resize.observe(source);
            }

            const text = node.data.trim();

            if (!roll) {
                label.letters.replaceChildren();
                label.text = '';
                continue;
            }

            if (text !== label.text) {
                label.letters.replaceChildren(
                    ...Array.from(graphemes.segment(text), ({segment}, index) => {
                        const letter = this.createSpan('t-motion-letter');

                        letter.dataset.letter = segment;
                        letter.dataset.rollLabel = text;
                        letter.style.setProperty('--t-motion-index', String(index));

                        return letter;
                    }),
                );
                label.text = text;
            }

            this.layoutLetters(node, label);
        }
    }

    private layoutLetters(node: Text, label: MotionLabel): void {
        const source = label.source.getBoundingClientRect();
        const rtl = getComputedStyle(label.letters).direction === 'rtl';
        const range = this.document.createRange();
        let offset = node.data.length - node.data.trimStart().length;

        Array.from(label.letters.children).forEach((element) => {
            const letter = element as HTMLElement;
            const length = letter.dataset.letter?.length ?? 0;

            const bounds = measureGrapheme(range, node, offset, length);
            offset += length;

            letter.style.setProperty(
                '--t-motion-offset',
                `${rtl ? source.right - bounds.right : bounds.left - source.left}px`,
            );
            letter.style.setProperty('--t-motion-width', `${bounds.width}px`);
            letter.style.setProperty('--t-motion-label-width', `${source.width}px`);
        });
    }

    private createSpan(className: string): HTMLSpanElement {
        const span = this.document.createElement('span');

        span.className = className;

        return span;
    }
}
