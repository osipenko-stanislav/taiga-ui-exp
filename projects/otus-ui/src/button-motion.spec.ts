import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';

import {OtusButtonMotionRuntime} from './button-motion';
import {MotionSurface} from './motion-surface';

interface SurfaceInteraction {
    readonly hostClass: string;
    readonly press: boolean;
    readonly text: boolean;
    readonly active: (touchPressed: boolean) => boolean;
    readonly level: () => string;
}

const surface = {update: jest.fn()};

@Component({
    selector: 'otus-test-button',
    template: '',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [
        OtusButtonMotionRuntime,
        {provide: MotionSurface, useValue: surface},
    ],
})
class TestHost {
    public readonly runtime = inject(OtusButtonMotionRuntime);
}

describe('OtusButtonMotionRuntime', () => {
    let fixture: ComponentFixture<TestHost> | undefined;
    let host: HTMLElement;
    let runtime: OtusButtonMotionRuntime;

    beforeEach(() => {
        surface.update.mockClear();
        TestBed.configureTestingModule({imports: [TestHost]});
        fixture = TestBed.createComponent(TestHost);
        host = fixture.nativeElement;
        runtime = fixture.componentInstance.runtime;
    });

    afterEach(() => {
        fixture?.destroy();
        fixture = undefined;
        TestBed.resetTestingModule();
    });

    function lastInteraction(): SurfaceInteraction {
        const calls = surface.update.mock.calls;

        return calls[calls.length - 1]![0] as SurfaceInteraction;
    }

    it('marks expressive buttons as the brand motion mode', () => {
        runtime.update('expressive', false, false);

        const interaction = lastInteraction();

        expect(interaction.hostClass).toBe('t-motion-button');
        expect(interaction.press).toBe(true);
        expect(interaction.text).toBe(true);
        expect(interaction.level()).toBe('expressive');
        expect(host.dataset['buttonMotion']).toBe('otus-brand');
        expect(host.classList.contains('t-motion-reduced')).toBe(false);
    });

    it('marks other non-none levels as the core motion mode', () => {
        runtime.update('medium', false, false);

        expect(lastInteraction().level()).toBe('medium');
        expect(host.dataset['buttonMotion']).toBe('otus-core');
    });

    it('removes the motion mode when the resolved level is none', () => {
        runtime.update('expressive', false, false);
        lastInteraction().level();
        expect(host.dataset['buttonMotion']).toBe('otus-brand');

        runtime.update('none', false, false);

        expect(lastInteraction().level()).toBe('none');
        expect(host.hasAttribute('data-button-motion')).toBe(false);
    });

    it('disables effects for reduced motion and marks the host', () => {
        runtime.update('expressive', true, false);

        expect(lastInteraction().level()).toBe('none');
        expect(host.classList.contains('t-motion-reduced')).toBe(true);
        expect(host.hasAttribute('data-button-motion')).toBe(false);
    });

    it('treats loading and disabled buttons as inactive', () => {
        runtime.update('medium', false, true);
        expect(lastInteraction().active(false)).toBe(false);

        runtime.update('medium', false, false);
        host.setAttribute('aria-disabled', 'true');
        expect(lastInteraction().active(false)).toBe(false);

        host.removeAttribute('aria-disabled');
        host.dataset['state'] = 'hover';
        expect(lastInteraction().active(false)).toBe(true);
    });

    it('removes host state when the component is destroyed', () => {
        runtime.update('expressive', false, false);
        lastInteraction().level();
        expect(host.hasAttribute('data-button-motion')).toBe(true);

        fixture?.destroy();
        fixture = undefined;

        expect(host.hasAttribute('data-button-motion')).toBe(false);
        expect(host.classList.contains('t-motion-reduced')).toBe(false);
    });
});
