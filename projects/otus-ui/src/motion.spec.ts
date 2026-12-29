import {TestBed} from '@angular/core/testing';

import {
    OTUS_UI_CONFIG,
    type OtusUiConfig,
    provideOtusUi,
} from './configuration';
import {
    OtusMotionService,
    provideOtusMotion,
    resolveMotionLevel,
} from './motion';

describe('resolveMotionLevel', () => {
    let host: HTMLElement;

    beforeEach(() => {
        host = document.createElement('div');
        document.body.append(host);
    });

    afterEach(() => {
        host.remove();
    });

    it('returns none when reduced motion is requested regardless of other settings', () => {
        expect(resolveMotionLevel('expressive', true, 'medium', host)).toBe('none');
    });

    it('prefers the local setting over the global level', () => {
        expect(resolveMotionLevel('minimal', false, 'medium', host)).toBe('medium');
    });

    it('uses the nearest legacy data-otus-motion scope when there is no local value', () => {
        const scope = document.createElement('div');

        scope.setAttribute('data-otus-motion', 'expressive');
        scope.append(host);
        document.body.append(scope);

        expect(resolveMotionLevel('minimal', false, undefined, host)).toBe(
            'expressive',
        );
        scope.remove();
    });

    it('falls back to the global level for unknown scope values', () => {
        const scope = document.createElement('div');

        scope.setAttribute('data-otus-motion', 'legacy-value');
        scope.append(host);
        document.body.append(scope);

        expect(resolveMotionLevel('medium', false, undefined, host)).toBe('medium');
        scope.remove();
    });
});

describe('OtusMotionService', () => {
    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it('defaults to minimal and accepts a string provideOtusMotion configuration', () => {
        TestBed.configureTestingModule({
            providers: [provideOtusMotion('medium')],
        });

        expect(TestBed.inject(OtusMotionService).level()).toBe('medium');
    });

    it('accepts an object provideOtusMotion configuration', () => {
        TestBed.configureTestingModule({
            providers: [provideOtusMotion({level: 'expressive'})],
        });

        expect(TestBed.inject(OtusMotionService).level()).toBe('expressive');
    });

    it('falls back to the motion value from provideOtusUi', () => {
        TestBed.configureTestingModule({
            providers: [provideOtusUi({motion: 'expressive'})],
        });

        expect(TestBed.inject(OtusMotionService).level()).toBe('expressive');
    });

    it('prefers provideOtusMotion over the motion value from provideOtusUi', () => {
        TestBed.configureTestingModule({
            providers: [
                provideOtusUi({motion: 'medium'}),
                provideOtusMotion({level: 'expressive'}),
            ],
        });

        expect(TestBed.inject(OtusMotionService).level()).toBe('expressive');
    });

    it('defaults to minimal without providers', () => {
        TestBed.configureTestingModule({});

        expect(TestBed.inject(OtusMotionService).level()).toBe('minimal');
    });

    it('updates the level through setLevel', () => {
        TestBed.configureTestingModule({
            providers: [provideOtusMotion('minimal')],
        });

        const service = TestBed.inject(OtusMotionService);

        service.setLevel('none');
        expect(service.level()).toBe('none');

        service.setLevel('expressive');
        expect(service.level()).toBe('expressive');
    });
});

describe('OTUS_UI_CONFIG', () => {
    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it('has an empty object factory by default', () => {
        const config = TestBed.inject(OTUS_UI_CONFIG);

        expect(config).toEqual({});
    });

    it('provides the configuration passed to provideOtusUi', () => {
        const config: OtusUiConfig = {motion: 'medium', school: 'otus-tech'};

        TestBed.configureTestingModule({providers: [provideOtusUi(config)]});

        expect(TestBed.inject(OTUS_UI_CONFIG)).toEqual(config);
    });
});
