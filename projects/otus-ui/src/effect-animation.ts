import {calcGeneratorDuration, maxGeneratorDuration, spring} from 'motion-dom';
import {type OtusMotionLevel} from './motion';

export interface OtusMotionOptions {
    readonly duration?: number;
    readonly delay?: number;
    readonly easing?: string;
    readonly distance?: number;
    readonly scale?: number;
    readonly direction?: 'inline' | 'block';
    readonly origin?: string;
    readonly stagger?: number;
    readonly stiffness?: number;
    readonly damping?: number;
    readonly mass?: number;
}

export class EffectAnimation {
    private readonly animations = new Set<Animation>();
    private readonly decorations = new Set<HTMLElement>();
    private readonly callbacks = new Set<() => void>();
    private readonly timing: KeyframeAnimationOptions;
    private generation = 0;
    readonly duration: number;
    readonly distance: number;
    readonly scale: number;
    private readonly step: number;
    private readonly limit: number;

    constructor(
        readonly host: HTMLElement,
        readonly options: OtusMotionOptions,
        level: OtusMotionLevel,
        pace: 'feedback' | 'transition' | 'stagger',
        spring?: OtusMotionOptions,
    ) {
        const style = getComputedStyle(host);
        const amplitude = {minimal: 0.35, medium: 0.7, expressive: 1}[level];
        const curve = style.getPropertyValue('--otus-motion-curve-feedback').trim();
        this.scale = options.scale ?? 1 + 0.18 * amplitude;
        // Let CSS resolve inherited calc() and time units exactly as for Button's glyphs.
        const probe = host.ownerDocument.createElement('span');
        probe.style.cssText =
            'position:absolute;visibility:hidden;transition-delay:var(--otus-motion-stagger-step,0s);transition-duration:var(--otus-motion-stagger-limit,200ms)';

        if (pace === 'stagger' && level === 'expressive') {
            probe.style.transitionDelay =
                'var(--otus-motion-stagger-expressive, var(--otus-motion-stagger-step, 0s))';
        }

        probe.style.width = 'var(--otus-motion-distance-' + level + ', 12px)';
        host.append(probe);
        // A computed time property resolves inherited calc() tokens to seconds.
        probe.style.animationDuration =
            'var(--otus-motion-duration-' + level + ', 300ms)';
        const measured = getComputedStyle(probe);
        const profileDuration = parseFloat(measured.animationDuration) * 1000;
        const durationFactor = pace === 'feedback' ? 1 : 1.6;
        const customSpring =
            options.stiffness !== undefined ||
            options.damping !== undefined ||
            options.mass !== undefined;
        const model =
            spring && profileSpring({...spring, ...options}, level, customSpring);
        const response = model && !options.easing ? sampleSpring(model) : undefined;
        this.duration = Math.max(
            0,
            options.duration ??
                (customSpring && response
                    ? response.duration
                    : profileDuration * durationFactor),
        );
        const easing =
            response &&
            'linear(' +
                response.displacements.map((x) => (1 - x).toFixed(5)).join(',') +
                ')';
        this.timing = {
            duration: this.duration,
            delay: Math.max(0, options.delay ?? 0),
            easing:
                options.easing &&
                CSS.supports('animation-timing-function', options.easing)
                    ? options.easing
                    : easing && CSS.supports('animation-timing-function', easing)
                      ? easing
                      : curve || 'ease-in-out',
            fill: 'backwards',
        };
        this.distance = options.distance ?? parseFloat(measured.width);
        this.step = Math.max(
            0,
            options.stagger ?? parseFloat(measured.transitionDelay) * 1000,
        );
        this.limit = parseFloat(measured.transitionDuration) * 1000;
        probe.remove();
    }

    public delay(index: number, count: number): number {
        // Compress the interval so the tail never starts as a single block.
        const step = Math.min(this.step, this.limit / Math.max(1, count - 1));

        return (this.options.delay ?? 0) + step * index;
    }

    play(
        target: Element,
        frames: Keyframe[],
        timing: KeyframeAnimationOptions = {},
    ): Animation {
        const animation = target.animate(frames, {...this.timing, ...timing});
        this.animations.add(animation);
        // Finished animations with forward fill still own their target until cancelled.
        return animation;
    }

    layer(): HTMLSpanElement {
        const span = this.host.ownerDocument.createElement('span');
        span.className = 'otus-effect-layer';
        span.setAttribute('aria-hidden', 'true');
        this.host.append(span);
        this.decorations.add(span);
        return span;
    }

    public async finishBurst(
        layer: HTMLElement,
        dots: readonly Animation[],
    ): Promise<void> {
        await Promise.allSettled(dots.map(async (dot) => dot.finished));

        for (const dot of dots) {
            this.animations.delete(dot);
        }

        this.decorations.delete(layer);
        layer.remove();
    }

    after(run: () => void): void {
        this.callbacks.add(run);
    }

    afterAnimations(): void {
        const generation = this.generation;
        const active = [...this.animations];
        if (!active.length) this.clear();
        else {
            Promise.all(active.map((animation) => animation.finished)).then(
                () => {
                    if (generation === this.generation) this.clear();
                },
                () => {},
            );
        }
    }

    clear(): void {
        this.generation++;
        for (const animation of this.animations) {
            // Settle observers of finished before removing the effect. Both operations
            // happen before paint, including when the next run reverses the movement.
            if (animation.playState !== 'idle' && animation.playbackRate !== 0)
                animation.finish();
            animation.cancel();
        }
        for (const decoration of this.decorations) decoration.remove();
        for (const callback of this.callbacks) callback();
        this.animations.clear();
        this.decorations.clear();
        this.callbacks.clear();
    }
}

export function profileSpring(
    options: OtusMotionOptions,
    level: OtusMotionLevel,
    custom: boolean,
): OtusMotionOptions {
    if (custom || level === 'expressive') return options;
    const critical = 2 * Math.sqrt((options.stiffness ?? 200) * (options.mass ?? 1));
    return {
        ...options,
        damping: Math.max(
            options.damping ?? 16,
            critical * (level === 'minimal' ? 1 : 0.85),
        ),
    };
}

// Sample Motion's trajectory once; the browser interpolates it between frames.
export function sampleSpring(options: OtusMotionOptions): {
    displacements: number[];
    duration: number;
} {
    const trajectory = spring({
        keyframes: [1, 0],
        stiffness: Math.max(1, options.stiffness ?? 200),
        damping: Math.max(0.1, options.damping ?? 16),
        mass: Math.max(0.1, options.mass ?? 1),
        restSpeed: 0.01,
        restDelta: 0.001,
    });
    const interval = 1000 / 120;
    const duration = Math.min(
        calcGeneratorDuration(trajectory, interval),
        maxGeneratorDuration,
    );
    const steps = Math.max(1, Math.ceil(duration / interval));
    const displacements = Array.from({length: steps + 1}, (_, step) =>
        step === steps ? 0 : trajectory.next((step / steps) * duration).value,
    );
    return {displacements, duration};
}
