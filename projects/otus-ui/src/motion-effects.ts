import {EffectAnimation, springFrames, type OtusMotionOptions} from './effect-animation';
import {type OtusMotionLevel} from './motion';
import {measureMotionItem} from './motion-primitives';
import {animateLabel} from './text-effects';

export type OtusMotionEffect =
    | 'press'
    | 'text'
    | 'spring'
    | 'fade'
    | 'scale'
    | 'slide'
    | 'blur'
    | 'stagger'
    | 'auto-height'
    | 'layout-transition'
    | 'ripple'
    | 'magnetic'
    | 'tilt'
    | 'highlight'
    | 'shine'
    | 'flip'
    | 'liquid'
    | 'particles'
    | 'gradient'
    | 'text-highlight'
    | 'morphing'
    | 'text-reveal'
    | 'rotating'
    | 'shimmering'
    | 'sliding-text'
    | 'splitting'
    | 'swapping'
    | 'typing'
    | 'counting'
    | 'scrolling-number'
    | 'sliding-number'
    | 'fade-reveal'
    | 'slide-reveal'
    | 'scroll-fade'
    | 'zoom-reveal'
    | 'image-zoom'
    | 'motion-grid'
    | 'page-transition'
    | 'pinned-list'
    | 'scroll-progress'
    | 'icon-transition'
    | 'icon-animation'
    | 'copy-feedback'
    | 'toggle-transition';

type Standalone = Exclude<OtusMotionEffect, 'press' | 'text' | 'text-reveal'>;

export function attachMotionEffect(
    host: HTMLElement,
    kind: Standalone,
    level: OtusMotionLevel,
    options: OtusMotionOptions,
): {play: () => void; destroy: () => void} {
    const tracking = ['magnetic', 'tilt', 'image-zoom'].includes(kind);
    const feedback = tracking || kind === 'ripple' || kind === 'highlight';
    const run = new EffectAnimation(
        host,
        options,
        level,
        feedback ? 'feedback' : 'transition',
    );
    const events = new AbortController();
    const cleanup: Array<() => void> = [];
    const children = (): HTMLElement[] =>
        Array.from(host.children).filter(
            (el): el is HTMLElement =>
                el instanceof HTMLElement && !el.classList.contains('otus-effect-layer'),
        );
    const content = (): string =>
        Array.from(host.childNodes)
            .filter(
                (node) =>
                    !(
                        node instanceof Element &&
                        node.classList.contains('otus-effect-layer')
                    ),
            )
            .map((node) => node.textContent)
            .join('');
    let previous = '';
    let priorBoxes: DOMRect[] = [];
    let highlight: HTMLElement | undefined;
    let highlightedItem: HTMLElement | undefined;
    let positions = new Map<Element, DOMRect>();
    let height = host.getBoundingClientRect().height;
    host.classList.add('otus-effect-host');
    const listen = (name: string, callback: EventListener): void =>
        host.addEventListener(name, callback, {signal: events.signal});
    const snapshot = (): Map<Element, DOMRect> =>
        new Map(children().map((el) => [el, el.getBoundingClientRect()]));
    const layout = kind === 'layout-transition' || kind === 'pinned-list';
    if (layout) positions = snapshot();

    function play(event?: Event): void {
        if (host.matches(':disabled,[aria-disabled=true]')) return;
        // Sample ongoing translations before cancelling so a reordered item can reverse smoothly.
        const offsets = new Map<Element, DOMPoint>();
        if (layout)
            for (const el of children()) {
                const translation = getComputedStyle(el).translate.split(' ');
                offsets.set(
                    el,
                    new DOMPoint(
                        parseFloat(translation[0]!) || 0,
                        parseFloat(translation[1]!) || 0,
                    ),
                );
            }
        const trackedChild = tracking ? host.firstElementChild : null;
        const current = trackedChild ? getComputedStyle(trackedChild) : null;
        const start = current
            ? {
                  transform: current.transform,
                  translate: current.translate,
                  scale: current.scale,
              }
            : {};
        const visibleHeight =
            kind === 'auto-height' && host.getAnimations().length
                ? host.getBoundingClientRect().height
                : height;
        const visibleCount =
            kind === 'counting'
                ? host.querySelector(':scope > .otus-effect-layer')?.textContent
                : null;
        const selected = highlight ? measureMotionItem(host, highlight) : undefined;
        run.clear();
        const child = host.firstElementChild ?? host;
        const pointer = event instanceof MouseEvent ? event : undefined;
        const box = host.getBoundingClientRect();
        const usePointer = pointer && !(pointer.detail === 0 && event?.type === 'click');
        const fraction = tracking ? 0.75 : 0.5;
        const x = usePointer ? pointer.clientX - box.left : box.width * fraction;
        const y = usePointer ? pointer.clientY - box.top : box.height * fraction;
        const rtl = getComputedStyle(host).direction === 'rtl' ? -1 : 1;
        const shift =
            options.direction === 'inline'
                ? rtl * run.distance + 'px 0'
                : '0 ' + run.distance + 'px';
        const origin = options.origin ?? 'center';
        const scale = [
            {scale: String(1 / run.scale), transformOrigin: origin},
            {scale: '1', transformOrigin: origin},
        ];
        switch (kind) {
            case 'spring': {
                const {frames, duration} = springFrames(options, rtl * run.distance);
                run.play(child, frames, {duration, easing: 'linear'});
                break;
            }
            case 'fade':
            case 'fade-reveal':
                run.play(host, [{opacity: 0}, {opacity: 1}]);
                break;
            case 'slide':
            case 'slide-reveal':
                run.play(host, [
                    {translate: shift, opacity: kind === 'slide' ? 1 : 0},
                    {translate: '0 0', opacity: 1},
                ]);
                break;
            case 'scale':
            case 'zoom-reveal':
                run.play(host, scale);
                break;
            case 'blur':
                run.play(host, [
                    {filter: 'blur(' + run.distance / 3 + 'px)'},
                    {filter: 'blur(0)'},
                ]);
                break;
            case 'stagger':
            case 'motion-grid':
                children().forEach((el, i) => {
                    const rect = el.getBoundingClientRect();
                    const step =
                        kind === 'motion-grid'
                            ? Math.hypot(rect.left - box.left, rect.top - box.top) /
                              Math.max(1, rect.width)
                            : i;
                    run.play(
                        el,
                        kind === 'motion-grid'
                            ? [
                                  {scale: '0.2', opacity: 0.1},
                                  {scale: '1', opacity: 1},
                              ]
                            : [
                                  {translate: shift, opacity: 0},
                                  {translate: '0 0', opacity: 1},
                              ],
                        {delay: run.delay(step)},
                    );
                });
                break;
            case 'auto-height': {
                const next = host.getBoundingClientRect().height;
                if (next !== visibleHeight)
                    run.play(host, [
                        {height: visibleHeight + 'px', overflow: 'clip'},
                        {height: next + 'px', overflow: 'clip'},
                    ]);
                height = next;
                break;
            }
            case 'layout-transition':
            case 'pinned-list': {
                const next = snapshot();
                for (const [el, rect] of next) {
                    const old = positions.get(el);
                    const offset = offsets.get(el);
                    if (old) {
                        const dx = old.left - rect.left + (offset?.x ?? 0);
                        const dy = old.top - rect.top + (offset?.y ?? 0);
                        if (dx || dy)
                            run.play(el, [
                                {translate: dx + 'px ' + dy + 'px'},
                                {translate: '0 0'},
                            ]);
                    }
                }
                positions = next;
                break;
            }
            case 'magnetic':
            case 'tilt':
            case 'image-zoom': {
                const dx = (x / (box.width || 1) - 0.5) * 2;
                const dy = (y / (box.height || 1) - 0.5) * 2;
                const state =
                    kind === 'tilt'
                        ? {
                              transform:
                                  'perspective(500px) rotateX(' +
                                  -dy * run.distance +
                                  'deg) rotateY(' +
                                  dx * run.distance +
                                  'deg)',
                          }
                        : kind === 'magnetic'
                          ? {
                                translate:
                                    dx * run.distance + 'px ' + dy * run.distance + 'px',
                            }
                          : {
                                scale: String(run.scale),
                                transformOrigin: x + 'px ' + y + 'px',
                            };
                if (!event) {
                    run.play(child, [start, {...state, offset: 0.55}, {}]);
                    run.afterAnimations();
                } else {
                    run.play(child, [start, state], {fill: 'forwards'});
                }
                return;
            }
            case 'highlight': {
                const items = children();
                const target = event
                    ? items.find(
                          (item) =>
                              event.target instanceof Node && item.contains(event.target),
                      )
                    : items[(items.indexOf(highlightedItem!) + 1) % items.length];
                if (!target) return;
                highlightedItem = target;
                const rect = measureMotionItem(host, target);
                const layer = run.layer();
                Object.assign(layer.style, {
                    inset: 'auto',
                    background: 'currentColor',
                    opacity: '0.14',
                    borderRadius: 'inherit',
                    left: rect.left + 'px',
                    top: rect.top + 'px',
                    width: rect.width + 'px',
                    height: rect.height + 'px',
                });
                run.play(layer, [
                    {
                        translate:
                            (selected ? selected.left - rect.left : 0) +
                            'px ' +
                            (selected ? selected.top - rect.top : 0) +
                            'px',
                        width: (selected?.width ?? rect.width) + 'px',
                        height: (selected?.height ?? rect.height) + 'px',
                        opacity: selected ? 0.14 : 0.04,
                    },
                    {
                        translate: '0 0',
                        opacity: 0.14,
                        width: rect.width + 'px',
                        height: rect.height + 'px',
                    },
                ]);
                highlight = layer;
                return;
            }
            case 'particles':
            case 'ripple':
            case 'shine':
            case 'liquid': {
                const layer = run.layer();
                layer.style.overflow = 'clip';
                if (kind === 'particles') {
                    for (let i = 0; i < 8; i++) {
                        const dot = document.createElement('i');
                        Object.assign(dot.style, {
                            position: 'absolute',
                            left: x + 'px',
                            top: y + 'px',
                            background: 'currentColor',
                            borderRadius: '50%',
                            width: '4px',
                            height: '4px',
                        });
                        layer.append(dot);
                        run.play(dot, [
                            {translate: '0 0', opacity: 1},
                            {
                                translate:
                                    run.distance * Math.cos((i * Math.PI) / 4) +
                                    'px ' +
                                    run.distance * Math.sin((i * Math.PI) / 4) +
                                    'px',
                                opacity: 0,
                            },
                        ]);
                    }
                } else if (kind === 'ripple') {
                    layer.style.background = 'currentColor';
                    const center = ' at ' + x + 'px ' + y + 'px)';
                    run.play(layer, [
                        {clipPath: 'circle(0px' + center, opacity: 0.35},
                        {
                            clipPath:
                                'circle(' +
                                Math.hypot(box.width, box.height) +
                                'px' +
                                center,
                            opacity: 0,
                        },
                    ]);
                } else if (kind === 'liquid') {
                    layer.style.background = 'currentColor';
                    run.play(layer, [
                        {clipPath: 'ellipse(70% 0% at 50% 110%)', opacity: 0.1},
                        {clipPath: 'ellipse(90% 140% at 50% 110%)', opacity: 0.24},
                        {opacity: 0},
                    ]);
                } else {
                    layer.style.background =
                        'linear-gradient(105deg, transparent 42%, currentColor 50%, transparent 58%) 100% 0 / 300% 100%';
                    run.play(layer, [
                        {backgroundPosition: '100% 0', opacity: 0.35},
                        {backgroundPosition: '0% 0', opacity: 0.35},
                    ]);
                }
                break;
            }
            case 'gradient':
            case 'shimmering':
            case 'text-highlight': {
                const mark = kind === 'text-highlight';
                if (!mark) {
                    host.classList.add('otus-effect-mask-label');
                    run.after(() => host.classList.remove('otus-effect-mask-label'));
                }
                const gradient = mark
                    ? 'linear-gradient(90deg,Highlight,Highlight)'
                    : kind === 'gradient'
                      ? 'linear-gradient(110deg,currentColor,Highlight,currentColor)'
                      : 'linear-gradient(100deg,currentColor 42%,Canvas 50%,currentColor 58%)';
                const frame = {
                    backgroundImage: gradient,
                    backgroundRepeat: 'no-repeat',
                    backgroundClip: mark ? 'border-box' : 'text',
                };
                run.play(host, [
                    {
                        ...frame,
                        backgroundSize: mark ? '0% 100%' : '250% 100%',
                        backgroundPosition: '100% 0',
                    },
                    {
                        ...frame,
                        backgroundSize: mark ? '100% 100%' : '250% 100%',
                        backgroundPosition: '0% 0',
                    },
                ]);
                break;
            }
            case 'typing':
            case 'swapping':
            case 'splitting':
            case 'morphing':
            case 'counting':
            case 'scrolling-number':
            case 'sliding-number':
                priorBoxes = animateLabel(
                    run,
                    kind,
                    visibleCount ?? previous,
                    priorBoxes,
                );
                break;
            case 'sliding-text':
            case 'rotating': {
                if (previous) {
                    const layer = run.layer();
                    layer.textContent = previous;
                    run.play(layer, [
                        {opacity: 1},
                        {
                            translate:
                                kind === 'rotating'
                                    ? '0 -100%'
                                    : -rtl * run.distance + 'px 0',
                            opacity: 0,
                        },
                    ]);
                }
                run.play(child, [
                    {
                        translate:
                            kind === 'rotating' ? '0 100%' : rtl * run.distance + 'px 0',
                        opacity: 0,
                    },
                    {translate: '0 0', opacity: 1},
                ]);
                break;
            }
            case 'page-transition':
                run.play(child, [
                    {opacity: 0, clipPath: 'inset(0 0 100% 0)'},
                    {opacity: 1, clipPath: 'inset(0)'},
                ]);
                break;
            case 'flip':
                run.play(child, [
                    {transform: 'perspective(450px) rotateY(0deg)'},
                    {transform: 'perspective(450px) rotateY(90deg)'},
                    {transform: 'perspective(450px) rotateY(0deg)'},
                ]);
                break;
            case 'icon-transition':
                run.play(child, [
                    {rotate: '-45deg', opacity: 0, scale: '0.65'},
                    {rotate: '0deg', opacity: 1, scale: '1'},
                ]);
                break;
            case 'icon-animation':
                run.play(child, [
                    {rotate: '0deg'},
                    {rotate: '-18deg'},
                    {rotate: '14deg'},
                    {rotate: '0deg'},
                ]);
                break;
            case 'copy-feedback':
                run.play(child, [
                    {clipPath: 'inset(0 100% 0 0)', scale: '0.8'},
                    {clipPath: 'inset(0)', scale: '1'},
                ]);
                break;
            case 'toggle-transition':
                run.play(child, [
                    {transform: 'rotateX(-90deg)', opacity: 0.2},
                    {transform: 'rotateX(0deg)', opacity: 1},
                ]);
                break;
            case 'scroll-fade':
            case 'scroll-progress': {
                const max = host.scrollHeight - host.clientHeight;
                if (max <= 0) {
                    for (const name of [
                        '--otus-scroll-progress',
                        '--otus-scroll-top',
                        '--otus-scroll-bottom',
                    ])
                        host.style.removeProperty(name);
                    return;
                }
                if (kind === 'scroll-progress') {
                    host.style.setProperty(
                        '--otus-scroll-progress',
                        String(Math.min(1, Math.max(0, host.scrollTop / max))),
                    );
                } else {
                    host.style.setProperty(
                        '--otus-scroll-top',
                        (host.scrollTop > 1 ? run.distance : 0) + 'px',
                    );
                    host.style.setProperty(
                        '--otus-scroll-bottom',
                        (max - host.scrollTop > 1 ? run.distance : 0) + 'px',
                    );
                }
                return;
            }
        }
        previous = content();
        run.afterAnimations();
    }

    const scroll = kind === 'scroll-fade' || kind === 'scroll-progress';
    if (scroll) {
        host.classList.add('t-otus-' + kind);
        listen('scroll', play);
        const resize = new ResizeObserver(() => play());
        resize.observe(host);
        cleanup.push(() => resize.disconnect());
        play();
    } else if (tracking) {
        const release = (): void => {
            const target = host.firstElementChild ?? host;
            const style = getComputedStyle(target);
            const start = {
                transform: style.transform,
                translate: style.translate,
                scale: style.scale,
                transformOrigin: style.transformOrigin,
            };
            run.clear();
            run.play(target, [start, {}], {delay: 0});
            run.afterAnimations();
        };
        listen('pointermove', play);
        listen('pointerleave', release);
        listen('focusin', play);
        listen('focusout', release);
    } else if (kind.endsWith('-reveal')) {
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) play();
        });
        observer.observe(host);
        cleanup.push(() => observer.disconnect());
    } else if (kind === 'highlight') {
        listen('pointerover', play);
        listen('focusin', play);
    } else if (['ripple', 'particles', 'liquid', 'shine', 'flip'].includes(kind)) {
        listen('click', play);
    } else if (!layout && kind !== 'copy-feedback') play();

    const contentObserver = new MutationObserver((records) => {
        const changed = records.some((record) => {
            if (
                record.target.parentElement?.closest('.otus-effect-layer') ||
                (record.target instanceof Element &&
                    record.target.closest('.otus-effect-layer'))
            )
                return false;
            return (
                record.type === 'characterData' ||
                [
                    ...Array.from(record.addedNodes),
                    ...Array.from(record.removedNodes),
                ].some(
                    (node) =>
                        !(
                            node instanceof Element &&
                            node.classList.contains('otus-effect-layer')
                        ),
                )
            );
        });
        if (changed) play();
    });
    contentObserver.observe(host, {childList: true, characterData: true, subtree: true});
    if (kind === 'auto-height' && host.firstElementChild) {
        const resize = new ResizeObserver(() => {
            const next = host.firstElementChild?.getBoundingClientRect().height;
            if (next !== undefined && next !== height) play();
        });
        resize.observe(host.firstElementChild);
        cleanup.push(() => resize.disconnect());
    }
    return {
        play: () => {
            play();
            contentObserver.takeRecords();
        },
        destroy: () => {
            events.abort();
            contentObserver.disconnect();
            for (const dispose of cleanup) dispose();
            run.clear();
            host.classList.remove('otus-effect-host', 't-otus-' + kind);
            for (const name of [
                '--otus-scroll-progress',
                '--otus-scroll-top',
                '--otus-scroll-bottom',
            ])
                host.style.removeProperty(name);
        },
    };
}
