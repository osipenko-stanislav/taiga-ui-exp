import {type OtusMotionEffect, type OtusMotionOptions} from '@otus-ui/core';

const entrance = {stiffness: 200, damping: 20, mass: 1};
const reflow = {stiffness: 320, damping: 25, mass: 0.8};

const references: Record<OtusMotionEffect, {page: string; options?: OtusMotionOptions}> =
    {
        spring: {page: 'spring', options: {stiffness: 200, damping: 16, mass: 1}},
        fade: {page: 'fade', options: entrance},
        scale: {page: 'zoom', options: {...entrance, scale: 2}},
        slide: {page: 'slide', options: {...entrance, direction: 'block', distance: 100}},
        blur: {page: 'blur', options: {...entrance, distance: 30}},
        stagger: {
            page: 'slide',
            options: {...entrance, direction: 'block', distance: 100, stagger: 100},
        },
        'auto-height': {page: 'auto-height', options: {stiffness: 300, damping: 30}},
        'layout-transition': {page: 'pinned-list', options: reflow},
        press: {page: 'button'},
        text: {page: 'rolling-text'},
        'text-reveal': {page: 'splitting-text'},
        ripple: {page: 'ripple-button', options: {duration: 600, easing: 'ease-out'}},
        magnetic: {
            page: 'magnetic',
            options: {stiffness: 100, damping: 10, mass: 0.5, distance: 15},
        },
        tilt: {page: 'tilt', options: {distance: 10}},
        highlight: {page: 'highlight', options: {stiffness: 500, damping: 40}},
        shine: {page: 'shine', options: {duration: 1200}},
        flip: {page: 'flip-button', options: {stiffness: 280, damping: 20}},
        liquid: {page: 'liquid-button'},
        particles: {
            page: 'particles',
            options: {duration: 800, distance: 30, stagger: 50, easing: 'ease-out'},
        },
        gradient: {page: 'gradient-text', options: {duration: 50000, easing: 'linear'}},
        'text-highlight': {
            page: 'highlight-text',
            options: {duration: 2000, easing: 'ease-in-out'},
        },
        morphing: {page: 'morphing-text'},
        rotating: {
            page: 'rotating-text',
            options: {distance: 50, duration: 300, easing: 'ease-out'},
        },
        shimmering: {
            page: 'shimmering-text',
            options: {duration: 1000, easing: 'ease-in-out'},
        },
        'sliding-text': {
            page: 'sliding-text',
            options: {duration: 250, easing: 'cubic-bezier(.4,0,.2,1)'},
        },
        splitting: {
            page: 'splitting-text',
            options: {duration: 700, distance: 150, stagger: 50, easing: 'ease-out'},
        },
        swapping: {
            page: 'swapping-text',
            options: {duration: 200, stagger: 40, easing: 'cubic-bezier(.4,0,.2,1)'},
        },
        typing: {page: 'typing-text', options: {duration: 1200}},
        counting: {page: 'counting-number', options: {stiffness: 90, damping: 50}},
        'scrolling-number': {
            page: 'scrolling-number',
            options: {stiffness: 90, damping: 30},
        },
        'sliding-number': {
            page: 'sliding-number',
            options: {stiffness: 200, damping: 20, mass: 0.4},
        },
        'fade-reveal': {page: 'fade', options: entrance},
        'slide-reveal': {
            page: 'effect',
            options: {...entrance, direction: 'block', distance: 100},
        },
        'scroll-fade': {page: 'scroll-fade', options: {distance: 40}},
        'zoom-reveal': {page: 'zoom', options: {...entrance, scale: 2}},
        'image-zoom': {
            page: 'image-zoom',
            options: {scale: 3, stiffness: 200, damping: 28},
        },
        'motion-grid': {
            page: 'motion-grid',
            options: {duration: 200, easing: 'ease-in-out'},
        },
        'page-transition': {
            page: 'page-transition',
            options: {duration: 500, easing: 'cubic-bezier(.4,0,.1,1)'},
        },
        'pinned-list': {page: 'pinned-list', options: reflow},
        'scroll-progress': {page: 'scroll-progress'},
        'icon-transition': {page: 'copy-button'},
        'icon-animation': {
            page: 'https://lucide-animated.com/icons/bell',
            options: {duration: 500, easing: 'ease-in-out', distance: 10},
        },
        'copy-feedback': {
            page: 'copy-button',
            options: {duration: 150, scale: 2, easing: 'cubic-bezier(.23,1,.32,1)'},
        },
        'toggle-transition': {
            page: 'icon-button',
            options: {duration: 400, easing: 'linear'},
        },
    };

export function motionReference(effect: OtusMotionEffect) {
    const {page, options} = references[effect];
    return {
        url: page.startsWith('https://')
            ? page
            : 'https://animate-ui.com/docs/primitives/animate-ui/' + page,
        options,
    };
}
