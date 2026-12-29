import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {type ComponentFixture, TestBed} from '@angular/core/testing';
import {TuiButton} from '@taiga-ui/core';

import {OtusMotionDirective} from './motion.directive';
import {type OtusMotionSetting, provideOtusMotion} from './motion';

describe('OtusMotionDirective', () => {
    const originalResizeObserver = globalThis.ResizeObserver;

    @Component({
        imports: [TuiButton, OtusMotionDirective],
        template: `
            <section [otusMotion]="level()">
                <button
                    tuiIconButton
                    type="button"
                    aria-label="Continue"
                >
                    Continue
                </button>
                <button tuiButton type="button" otusMotion="none">Cancel</button>
            </section>
        `,
        changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class Test {
        public readonly level = signal<OtusMotionSetting>('expressive');
    }

    let fixture: ComponentFixture<Test>;
    let buttons: NodeListOf<HTMLButtonElement>;

    beforeEach(async () => {
        globalThis.ResizeObserver = class {
            public disconnect(): void {}
            public observe(): void {}
            public unobserve(): void {}
        } as unknown as typeof ResizeObserver;

        TestBed.configureTestingModule({
            imports: [Test],
            providers: [provideOtusMotion({level: 'minimal'})],
        });
        fixture = TestBed.createComponent(Test);
        await render();
        buttons = fixture.nativeElement.querySelectorAll('button');
    });

    afterEach(() => {
        fixture?.destroy();
        TestBed.resetTestingModule();
        globalThis.ResizeObserver = originalResizeObserver;
    });

    async function render(): Promise<void> {
        fixture.detectChanges();
        await fixture.whenStable();
        await new Promise<void>((resolve) => setTimeout(resolve, 0));
    }

    it('applies the inherited context level to buttons', () => {
        expect(buttons[0]!.dataset['buttonMotion']).toBe('otus-brand');
        expect(buttons[0]!.dataset['otusMotionLevel']).toBe('expressive');
    });

    it('lets a local none value disable motion on a single button', () => {
        expect(buttons[1]!.hasAttribute('data-button-motion')).toBe(false);
        expect(buttons[1]!.hasAttribute('data-otus-motion-level')).toBe(false);
    });

    it('updates buttons when the surrounding level changes', async () => {
        fixture.componentInstance.level.set('medium');
        await render();

        expect(buttons[0]!.dataset['buttonMotion']).toBe('otus-core');
        expect(buttons[0]!.dataset['otusMotionLevel']).toBe('medium');
    });

    it('does not add button state to a host without an adapter', () => {
        const section = fixture.nativeElement.querySelector('section') as HTMLElement;

        expect(section.hasAttribute('data-button-motion')).toBe(false);
    });
});
