import {
    type EnvironmentProviders,
    InjectionToken,
    makeEnvironmentProviders,
} from '@angular/core';

import type {OtusMotionSetting} from './motion';

export interface OtusUiConfig {
    readonly motion?: OtusMotionSetting;
    readonly school?: string;
}

export const OTUS_UI_CONFIG = new InjectionToken<OtusUiConfig>('OTUS_UI_CONFIG', {
    factory: () => ({}),
});

export function provideOtusUi(config: OtusUiConfig = {}): EnvironmentProviders {
    return makeEnvironmentProviders([{provide: OTUS_UI_CONFIG, useValue: config}]);
}
