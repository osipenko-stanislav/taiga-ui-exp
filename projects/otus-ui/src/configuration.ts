import {EnvironmentProviders, InjectionToken, makeEnvironmentProviders} from '@angular/core';

import type {OtusMotionLevel} from './motion';

export interface OtusUiConfig {
    readonly motion?: OtusMotionLevel;
    readonly school?: string;
}

export const OTUS_UI_CONFIG = new InjectionToken<OtusUiConfig>('OTUS_UI_CONFIG', {
    factory: () => ({}),
});

export function provideOtusUi(config: OtusUiConfig = {}): EnvironmentProviders {
    return makeEnvironmentProviders([
        {provide: OTUS_UI_CONFIG, useValue: config},
    ]);
}
