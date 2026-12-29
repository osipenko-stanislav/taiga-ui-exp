import {springValue} from 'motion-dom';
import {
    EffectAnimation,
    profileSpring,
    sampleSpring,
    type OtusMotionOptions,
} from './effect-animation';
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

const springModels: Partial<Record<Standalone, OtusMotionOptions>> = {
    'auto-height': {stiffness: 300, damping: 30},
    'image-zoom': {stiffness: 200, damping: 28},
    highlight: {stiffness: 500, damping: 40},
    flip: {stiffness: 280, damping: 20},
    tilt: {stiffness: 300, damping: 25, mass: 0.5},
    counting: {stiffness: 90, damping: 50},
    'scrolling-number': {stiffness: 90, damping: 30},
    'sliding-number': {stiffness: 200, damping: 20, mass: 0.4},
};

export function attachMotionEffect(
    host: HTMLElement,
    kind: Standalone,
    level: OtusMotionLevel,
    options: OtusMotionOptions,
): {play: () => void; destroy: () => void} {
    const tracking = ['magnetic', 'tilt', 'image-zoom'].includes(kind);
    const feedback = tracking || kind === 'ripple' || kind === 'highlight';
    const entrance = [
        'fade',
        'slide',
        'scale',
        'blur',
        'stagger',
        'fade-reveal',
        'slide-reveal',
        'zoom-reveal',
    ].includes(kind);
    const reflow = kind === 'layout-transition' || kind === 'pinned-list';
    const spring = entrance
        ? {stiffness: 200, damping: 20}
        : reflow
          ? {stiffness: 320, damping: 25, mass: 0.8}
          : springModels[kind];
    const transition = kind === 'stagger' ? 'stagger' : 'transition';
    const run = new EffectAnimation(
        host,
        options,
        level,
        feedback ? 'feedback' : transition,
        spring,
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
    let flipFaces: Animation[] = [];
    let flipped = false;
    const faces = kind === 'flip' ? children() : [];
    const flipProgress =
        faces.length === 2 &&
        options.duration === undefined &&
        !options.easing &&
        !options.delay
            ? springValue<number>(
                  0,
                  profileSpring(
                      {...springModels.flip, ...options},
                      level,
                      options.stiffness !== undefined ||
                          options.damping !== undefined ||
                          options.mass !== undefined,
                  ),
              )
            : undefined;
    if (flipProgress) {
        const initial = faces.map((face) => ({
            transform: face.style.transform,
            opacity: face.style.opacity,
        }));
        flipProgress.on('change', (progress) => {
            faces.forEach((face, index) => {
                const offset = progress - index;
                face.style.transform = `translateY(${50 * offset}%) rotateX(${90 * (index ? -offset : offset)}deg)`;
                face.style.opacity = String(index ? progress : 1 - progress);
            });
        });
        cleanup.push(() => {
            flipProgress.destroy();
            faces.forEach((face, index) => Object.assign(face.style, initial[index]));
        });
    }
    let wipe: Animation | undefined;
    let wipeStart = 100;
    let wipeFromLeft = true;
    let releaseDrag: (() => boolean) | undefined;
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
        if (kind === 'flip' && (flipProgress || flipFaces.length)) {
            const next = event
                ? event.type === 'pointerenter' || event.type === 'focusin'
                : !flipped;
            if (next !== flipped) {
                if (flipProgress) flipProgress.set(Number(next));
                else for (const face of flipFaces) face.reverse();
                flipped = next;
            }
            return;
        }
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
        const trackedChild =
            tracking || kind === 'toggle-transition' ? host.firstElementChild : null;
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
        let visibleLabel = previous;
        let labelPose: Keyframe | undefined;
        if (kind === 'rotating' && host.firstElementChild) {
            const incoming = getComputedStyle(host.firstElementChild);
            const outgoing = host.querySelector(':scope > .otus-effect-layer');
            const outgoingStyle = outgoing && getComputedStyle(outgoing);
            const outgoingVisible =
                outgoingStyle && Number(outgoingStyle.opacity) > Number(incoming.opacity);
            const style = outgoingVisible ? outgoingStyle : incoming;
            if (outgoingVisible) visibleLabel = outgoing?.textContent ?? previous;
            labelPose = {translate: style.translate, opacity: style.opacity};
        }
        const visibleCount =
            kind === 'counting'
                ? host.querySelector(':scope > .otus-effect-layer')?.textContent
                : null;
        const highlightTarget =
            kind === 'highlight' && event
                ? children().find(
                      (item) =>
                          event.target instanceof Node && item.contains(event.target),
                  )
                : undefined;
        if (
            kind === 'highlight' &&
            event &&
            (!highlightTarget || highlightedItem === highlightTarget)
        )
            return;
        const selected = highlight?.isConnected
            ? measureMotionItem(host, highlight)
            : undefined;
        // The bound panels exchange content before replay. The previously covered area
        // is now the visible part of the incoming panel.
        const wipeProgress = wipe?.effect?.getComputedTiming().progress;
        const interruptedWipe = wipeProgress != null && wipeProgress < 1;

        if (kind !== 'particles') {
            run.clear();
        }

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
                if (releaseDrag?.()) return;
                const {displacements, duration} = sampleSpring(
                    profileSpring(
                        {
                            stiffness: 200,
                            damping: 16,
                            ...options,
                        },
                        level,
                        options.stiffness !== undefined ||
                            options.damping !== undefined ||
                            options.mass !== undefined,
                    ),
                );
                const compression = Math.min(
                    0.12,
                    Math.abs(run.distance) / Math.max(1, box.width),
                );
                const frames: Keyframe[] = [
                    {scale: '1', offset: 0, easing: 'ease-out'},
                    ...displacements.map((x, index) => ({
                        scale: String(1 - compression * x),
                        offset: 0.18 + 0.82 * (index / (displacements.length - 1)),
                    })),
                ];
                run.play(child, frames, {duration, easing: 'linear'});
                break;
            }
            case 'fade':
            case 'fade-reveal':
                run.play(
                    host,
                    [{opacity: 0}, {opacity: 1}],
                    kind === 'fade-reveal' && !options.stiffness
                        ? {easing: options.easing ?? 'ease-in-out'}
                        : {},
                );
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
                if (kind === 'zoom-reveal' && !options.stiffness) {
                    run.play(
                        host,
                        [
                            {...scale[0], opacity: 0},
                            {...scale[1], opacity: 1},
                        ],
                        {easing: options.easing ?? 'cubic-bezier(.23,1,.32,1)'},
                    );
                } else run.play(host, scale);
                break;
            case 'blur':
                run.play(host, [
                    {filter: 'blur(' + run.distance / 3 + 'px)'},
                    {filter: 'blur(0)'},
                ]);
                break;
            case 'stagger':
                children().forEach((item, index, items) =>
                    run.play(
                        item,
                        [
                            {translate: shift, opacity: 0},
                            {translate: '0 0', opacity: 1},
                        ],
                        {delay: run.delay(index, items.length)},
                    ),
                );
                break;
            case 'motion-grid':
                for (const item of children()) {
                    const rect = item.getBoundingClientRect();
                    const distance = Math.hypot(
                        rect.left + rect.width / 2 - box.left - box.width / 2,
                        rect.top + rect.height / 2 - box.top - box.height / 2,
                    );
                    const ring = Math.round(distance / Math.max(rect.width, 1));
                    run.play(
                        item,
                        [
                            {opacity: 0.18, scale: '0.82'},
                            {opacity: 1, scale: '1', offset: 0.35},
                            {opacity: 0.18, scale: '0.82'},
                        ],
                        {
                            duration: options.duration ?? run.duration * 0.65,
                            delay:
                                (options.delay ?? 0) +
                                ring * (options.stagger ?? run.duration * 0.08),
                        },
                    );
                }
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
                                  'perspective(800px) rotateX(' +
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
                                scale: String(
                                    options.scale ??
                                        {minimal: 1.12, medium: 1.5, expressive: 2}[
                                            level
                                        ],
                                ),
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
                const target =
                    highlightTarget ??
                    items[(items.indexOf(highlightedItem!) + 1) % items.length];
                if (!target) return;
                highlightedItem = target;
                const rect = measureMotionItem(host, target);
                const layer = run.layer();
                Object.assign(layer.style, {
                    inset: 'auto',
                    background: 'currentColor',
                    opacity: '0.14',
                    borderRadius: getComputedStyle(target).borderRadius,
                    transformOrigin: 'top left',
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
                        scale: String(
                            (selected?.width ?? rect.width) / (rect.width || 1),
                        ),
                        opacity: selected ? 0.14 : 0.04,
                    },
                    {
                        translate: '0 0',
                        opacity: 0.14,
                        scale: '1',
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
                layer.style.overflow = kind === 'particles' ? 'visible' : 'clip';
                if (kind === 'particles') {
                    const dots: Animation[] = [];
                    const count = 6;

                    for (let i = 0; i < count; i++) {
                        const dot = document.createElement('i');
                        Object.assign(dot.style, {
                            position: 'absolute',
                            left: x - 2 + 'px',
                            top: y - 2 + 'px',
                            background: 'var(--otus-background-accent-2, currentColor)',
                            borderRadius: '50%',
                            width: '4px',
                            height: '4px',
                        });
                        layer.append(dot);
                        const angle = (i * 2 * Math.PI) / count;
                        const radius = options.distance ?? run.distance * 4;
                        const dx = radius * Math.cos(angle);
                        const dy = radius * Math.sin(angle);
                        const animation = run.play(
                            dot,
                            [
                                {translate: '0 0', scale: '0', opacity: 0},
                                {
                                    translate: dx / 2 + 'px ' + dy / 2 + 'px',
                                    scale: '1',
                                    opacity: 1,
                                },
                                {
                                    translate: dx + 'px ' + dy + 'px',
                                    scale: '0',
                                    opacity: 0,
                                },
                            ],
                            {
                                delay: run.delay(i, count),
                                easing: options.easing ?? 'ease-out',
                                fill: 'both',
                            },
                        );

                        dots.push(animation);
                    }

                    void run.finishBurst(layer, dots);

                    return;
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
                    layer.style.background =
                        'linear-gradient(currentColor,currentColor) left bottom / 100% 100% no-repeat';
                    run.play(layer, [
                        {clipPath: 'inset(calc(100% - 3px) 100% 0 0)', opacity: 0.24},
                        {
                            clipPath: 'inset(calc(100% - 3px) 0 0 0)',
                            opacity: 0.24,
                            offset: 0.35,
                        },
                        {clipPath: 'inset(0)', opacity: 0.24, offset: 0.8},
                        {clipPath: 'inset(0)', opacity: 0},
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
            case 'text-highlight': {
                const mark = kind === 'text-highlight';
                if (!mark) {
                    host.classList.add('otus-effect-mask-label');
                    run.after(() => host.classList.remove('otus-effect-mask-label'));
                }
                const paint = {
                    backgroundImage: mark
                        ? 'linear-gradient(90deg, color-mix(in srgb, var(--otus-background-accent-2) 34%, transparent), color-mix(in srgb, var(--otus-background-accent-2) 34%, transparent))'
                        : 'linear-gradient(90deg, currentColor, var(--otus-background-accent-2), currentColor)',
                    backgroundClip: mark ? 'border-box' : 'text',
                    backgroundRepeat: mark ? 'no-repeat' : 'repeat-x',
                };
                run.play(
                    host,
                    [
                        {
                            ...paint,
                            backgroundSize: mark ? '0% 100%' : '200% 100%',
                            backgroundPosition: '0% 0%',
                        },
                        {
                            ...paint,
                            backgroundSize: mark ? '100% 100%' : '200% 100%',
                            backgroundPosition: mark ? '0% 0%' : '200% 65%',
                        },
                    ],
                    {
                        fill: 'both',
                        easing:
                            options.easing ??
                            (mark ? 'cubic-bezier(.23,1,.32,1)' : 'linear'),
                        duration: options.duration ?? run.duration * (mark ? 1 : 4),
                    },
                );
                return;
            }
            case 'shimmering':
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
                if (
                    visibleLabel === child.textContent &&
                    labelPose &&
                    visibleLabel !== previous
                ) {
                    run.play(child, [labelPose, {translate: '0 0', opacity: 1}]);
                    break;
                }
                const sequence = kind === 'rotating' && Boolean(visibleLabel);
                const exitDuration = sequence ? run.duration * 0.5 : 0;
                const enterDelay = exitDuration * 0.55;
                if (visibleLabel) {
                    const layer = run.layer();
                    layer.textContent = visibleLabel;
                    run.play(
                        layer,
                        [
                            labelPose ?? {opacity: 1},
                            {
                                translate:
                                    kind === 'rotating'
                                        ? '0 -' + run.distance + 'px'
                                        : '0 calc(100% + ' + run.distance + 'px)',
                                opacity: 0,
                            },
                        ],
                        {fill: 'both', duration: sequence ? exitDuration : run.duration},
                    );
                }
                run.play(
                    child,
                    [
                        {
                            translate:
                                kind === 'rotating'
                                    ? '0 ' + run.distance + 'px'
                                    : '0 calc(-100% - ' + run.distance + 'px)',
                            opacity: 0,
                        },
                        {translate: '0 0', opacity: 1},
                    ],
                    {
                        delay: (options.delay ?? 0) + enterDelay,
                        duration: run.duration - enterDelay,
                    },
                );
                break;
            }
            case 'page-transition': {
                const outgoing = children()[1];
                if (outgoing && previous) {
                    const oldOpacity = outgoing.style.opacity;
                    outgoing.style.opacity = '1';
                    run.after(() => {
                        outgoing.style.opacity = oldOpacity;
                    });
                }
                wipeFromLeft = interruptedWipe ? !wipeFromLeft : rtl === 1;
                wipeStart = interruptedWipe
                    ? Math.max(0, Math.min(100, 100 - wipeStart * (1 - wipeProgress)))
                    : 100;
                const clipPath = wipeFromLeft
                    ? `inset(0 0 0 ${wipeStart}%)`
                    : `inset(0 ${wipeStart}% 0 0)`;
                wipe = run.play(child, [{clipPath}, {clipPath: 'inset(0)'}], {
                    easing: options.easing ?? 'cubic-bezier(.77,0,.175,1)',
                    delay: interruptedWipe ? 0 : options.delay,
                    duration: (run.duration * wipeStart) / 100,
                });
                break;
            }
            case 'flip': {
                const back = children()[1];
                if (back) {
                    const frontAnimation = run.play(
                        child,
                        [
                            {transform: 'translateY(0) rotateX(0)', opacity: 1},
                            {transform: 'translateY(50%) rotateX(90deg)', opacity: 0},
                        ],
                        {fill: 'both'},
                    );
                    const backAnimation = run.play(
                        back,
                        [
                            {transform: 'translateY(-50%) rotateX(90deg)', opacity: 0},
                            {transform: 'translateY(0) rotateX(0)', opacity: 1},
                        ],
                        {fill: 'both'},
                    );
                    flipFaces = [frontAnimation, backAnimation];
                    flipped = true;
                    return;
                }
                run.play(child, [
                    {transform: 'rotateX(0)'},
                    {transform: 'rotateX(90deg)', opacity: 0.2},
                    {transform: 'rotateX(0)'},
                ]);
                break;
            }
            case 'icon-transition':
                run.play(child, [
                    {rotate: '-45deg', opacity: 0, scale: '0.65'},
                    {rotate: '0deg', opacity: 1, scale: '1'},
                ]);
                break;
            case 'icon-animation':
                run.play(
                    child,
                    [0, -1, 1, -1, 0].map((factor) => ({
                        rotate: factor * run.distance + 'deg',
                    })),
                );
                break;
            case 'copy-feedback': {
                const outgoing = children()[1];
                const hidden = {
                    opacity: 0,
                    scale: String(1 / run.scale),
                    filter: 'blur(2px)',
                };
                const visible = {opacity: 1, scale: '1', filter: 'blur(0)'};
                if (outgoing) run.play(outgoing, [visible, hidden]);
                run.play(child, [hidden, visible]);
                break;
            }
            case 'toggle-transition':
                {
                    const pressed = host.closest('[aria-pressed]') ?? child;
                    const peak =
                        pressed.getAttribute('aria-pressed') === 'false' ? 0.85 : 1.3;
                    run.play(
                        child,
                        [
                            {
                                scale:
                                    start.scale === 'none' ? '1' : (start.scale ?? '1'),
                                easing: 'ease-out',
                            },
                            {
                                scale: String(peak),
                                offset: 0.4,
                                easing: 'cubic-bezier(.34,1.56,.64,1)',
                            },
                            {scale: '1'},
                        ],
                        {duration: options.duration ?? Math.min(250, run.duration)},
                    );
                }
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
                        Math.min(run.distance, Math.max(0, host.scrollTop * 2)) + 'px',
                    );
                    host.style.setProperty(
                        '--otus-scroll-bottom',
                        Math.min(run.distance, Math.max(0, (max - host.scrollTop) * 2)) +
                            'px',
                    );
                }
                return;
            }
        }
        previous = content();
        run.afterAnimations();
    }

    // A moving pointer changes the existing spring target and retains its velocity.
    const face = host.firstElementChild;
    const magneticFollow =
        kind === 'magnetic' && options.duration === undefined && !options.easing;
    if ((kind === 'spring' || magneticFollow) && face instanceof HTMLElement) {
        const physics =
            kind === 'spring'
                ? {stiffness: 200, damping: 16, mass: 1}
                : {stiffness: 100, damping: 10, mass: 0.5};
        const config = profileSpring(
            {
                stiffness: options.stiffness ?? physics.stiffness,
                damping: options.damping ?? physics.damping,
                mass: options.mass ?? physics.mass,
            },
            level,
            options.stiffness !== undefined ||
                options.damping !== undefined ||
                options.mass !== undefined,
        );
        const {stiffness, damping, mass} = config;
        const x = springValue<number>(0, {stiffness, damping, mass});
        const y = springValue<number>(0, {stiffness, damping, mass});
        const previousTranslate = face.style.translate;
        const paint = (): void => {
            face.style.translate =
                x.get() || y.get() ? x.get() + 'px ' + y.get() + 'px' : previousTranslate;
        };
        x.on('change', paint);
        y.on('change', paint);
        let pointer: number | undefined;
        let origin = new DOMPoint();
        const rest = (): void => {
            x.set(0);
            y.set(0);
        };
        if (kind === 'spring') {
            releaseDrag = () => {
                if (!x.get() && !y.get() && pointer === undefined) return false;
                if (pointer !== undefined && host.hasPointerCapture(pointer))
                    host.releasePointerCapture(pointer);
                pointer = undefined;
                rest();
                return true;
            };
            host.classList.add('t-motion-draggable');
            listen('pointerdown', (event) => {
                if (
                    !(event instanceof PointerEvent) ||
                    event.button !== 0 ||
                    !event.isPrimary
                )
                    return;
                if (face.getAnimations().length) {
                    const offset = getComputedStyle(face).translate.split(' ');
                    run.clear();
                    x.jump(parseFloat(offset[0]!) || 0);
                    y.jump(parseFloat(offset[1]!) || 0);
                } else {
                    x.jump(x.get());
                    y.jump(y.get());
                }

                origin = new DOMPoint(event.clientX - x.get(), event.clientY - y.get());
                pointer = event.pointerId;
                host.setPointerCapture(pointer);
            });
            listen('pointermove', (event) => {
                if (!(event instanceof PointerEvent) || event.pointerId !== pointer)
                    return;

                // Track the pointer directly while retaining velocity for the release spring.
                x.updateAndNotify(event.clientX - origin.x);
                y.updateAndNotify(event.clientY - origin.y);
            });
            listen('lostpointercapture', () => {
                pointer = undefined;
                rest();
            });
        } else {
            const view = host.ownerDocument.defaultView;
            const follow = (event: PointerEvent): void => {
                if (event.pointerType === 'touch') return;
                const rect = host.getBoundingClientRect();
                const dx = event.clientX - rect.left - rect.width / 2;
                const dy = event.clientY - rect.top - rect.height / 2;
                const range = 120;
                const proximity = 1 - Math.hypot(dx, dy) / range;
                if (proximity <= 0) {
                    rest();
                    return;
                }
                // The maximum pull occurs halfway between the centre and the field edge.
                const strength = ((4 * run.distance) / range) * proximity;
                run.clear();
                x.set(dx * strength);
                y.set(dy * strength);
            };
            const observer = new IntersectionObserver(([entry]) => {
                if (entry?.isIntersecting)
                    view?.addEventListener('pointermove', follow, {
                        passive: true,
                        signal: events.signal,
                    });
                else {
                    view?.removeEventListener('pointermove', follow);
                    rest();
                }
            });
            observer.observe(host);
            cleanup.push(() => observer.disconnect());
            view?.addEventListener('blur', rest, {signal: events.signal});
        }
        cleanup.push(() => {
            if (pointer !== undefined && host.hasPointerCapture(pointer))
                host.releasePointerCapture(pointer);
            if (kind === 'spring') host.classList.remove('t-motion-draggable');
            x.destroy();
            y.destroy();
            face.style.translate = previousTranslate;
        });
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
        if (kind === 'image-zoom' && face instanceof HTMLElement) {
            const initialOrigin = face.style.transformOrigin;
            const aim = (event: Event): void => {
                if (!(event instanceof PointerEvent)) return;
                const rect = host.getBoundingClientRect();
                face.style.transformOrigin =
                    event.clientX - rect.left + 'px ' + (event.clientY - rect.top) + 'px';
            };
            listen('pointermove', aim);
            listen('pointerenter', (event) => {
                if ((event as PointerEvent).pointerType !== 'touch') {
                    aim(event);
                    play(event);
                }
            });
            listen('pointerdown', (event) => {
                if ((event as PointerEvent).pointerType === 'touch') {
                    aim(event);
                    play(event);
                }
            });
            listen('pointerup', (event) => {
                if ((event as PointerEvent).pointerType === 'touch') release();
            });
            listen('pointercancel', release);
            listen('pointerleave', release);
            cleanup.push(() => {
                face.style.transformOrigin = initialOrigin;
            });
        } else if (!magneticFollow) {
            listen('pointermove', play);
            listen('pointerleave', release);
        }
        listen('focusin', play);
        listen('focusout', release);
    } else if (kind.endsWith('-reveal')) {
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) play();
        });
        observer.observe(host);
        cleanup.push(() => observer.disconnect());
    } else if (kind === 'icon-animation') {
        const trigger = host.closest('button') ?? host;
        const settle = (): void => {
            const icon = host.firstElementChild ?? host;
            const rotate = getComputedStyle(icon).rotate;
            run.clear();
            run.play(icon, [{rotate}, {rotate: '0deg'}], {delay: 0});
            run.afterAnimations();
        };
        trigger.addEventListener('pointerenter', play, {signal: events.signal});
        trigger.addEventListener('focusin', play, {signal: events.signal});
        trigger.addEventListener('pointerleave', settle, {signal: events.signal});
        trigger.addEventListener('focusout', settle, {signal: events.signal});
    } else if (kind === 'highlight') {
        listen('pointerover', play);
        listen('focusin', play);
    } else if (kind === 'flip' && host.children.length === 2) {
        const trigger = host.closest('button') ?? host;
        for (const name of ['pointerenter', 'pointerleave', 'focusin', 'focusout']) {
            trigger.addEventListener(name, play, {signal: events.signal});
        }
    } else if (['ripple', 'particles', 'liquid', 'shine', 'flip'].includes(kind)) {
        listen('click', play);
    } else if (
        !layout &&
        ![
            'copy-feedback',
            'spring',
            'toggle-transition',
            'page-transition',
            'rotating',
        ].includes(kind)
    )
        play();
    else previous = content();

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
