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
        pace: 'feedback' | 'transition',
    ) {
        const style = getComputedStyle(host);
        const amplitude = {minimal: 0.35, medium: 0.7, expressive: 1}[level];
        const curve = style.getPropertyValue('--otus-motion-curve-feedback').trim();
        this.scale = options.scale ?? 1 + 0.18 * amplitude;
        // Let CSS resolve inherited calc() and time units exactly as for Button's glyphs.
        const probe = host.ownerDocument.createElement('span');
        probe.style.cssText =
            'position:absolute;visibility:hidden;transition-delay:var(--otus-motion-stagger-step,0s);transition-duration:var(--otus-motion-stagger-limit,200ms)';
        probe.style.width = 'var(--otus-motion-distance-' + level + ', 12px)';
        host.append(probe);
        // A computed time property resolves inherited calc() tokens to seconds.
        probe.style.animationDuration =
            'var(--otus-motion-duration-' + level + ', 300ms)';
        const measured = getComputedStyle(probe);
        const profileDuration = parseFloat(measured.animationDuration) * 1000;
        const durationFactor = pace === 'transition' ? 1.6 : 1;
        this.duration = Math.max(0, options.duration ?? profileDuration * durationFactor);
        this.timing = {
            duration: this.duration,
            delay: Math.max(0, options.delay ?? 0),
            easing:
                options.easing &&
                CSS.supports('animation-timing-function', options.easing)
                    ? options.easing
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

    delay(index: number): number {
        return (this.options.delay ?? 0) + Math.min(this.limit, this.step * index);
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

// Closed-form displacement of a damped oscillator released from rest.
export function springFrames(
    options: OtusMotionOptions,
    distance: number,
): {frames: Keyframe[]; duration: number} {
    const frequency = Math.sqrt(
        Math.max(1, options.stiffness ?? 120) / Math.max(0.1, options.mass ?? 1),
    );
    const decay =
        Math.max(0.1, options.damping ?? 13) / (2 * Math.max(0.1, options.mass ?? 1));
    const delta = decay * decay - frequency * frequency;
    const rate = Math.sqrt(Math.abs(delta));
    const seconds = Math.min(6, 6 / (delta > 0 ? decay - rate : decay));
    const frames = Array.from({length: 91}, (_, i) => {
        const t = (seconds * i) / 90;
        let x: number;
        if (rate < 0.0001) x = Math.exp(-decay * t) * (1 + decay * t);
        else if (delta < 0)
            x =
                Math.exp(-decay * t) *
                (Math.cos(rate * t) + (decay / rate) * Math.sin(rate * t));
        else
            x =
                ((decay + rate) * Math.exp((-decay + rate) * t) -
                    (decay - rate) * Math.exp((-decay - rate) * t)) /
                (2 * rate);
        return {translate: (i === 90 ? 0 : distance * x) + 'px 0'};
    });
    return {frames, duration: seconds * 1000};
}
