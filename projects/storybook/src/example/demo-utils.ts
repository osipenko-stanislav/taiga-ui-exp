import {
    AsyncPipe,
    NgForOf,
    NgIf,
    NgSwitch,
    NgSwitchCase,
    NgSwitchDefault,
} from '@angular/common';
import {RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {TuiAddonDoc} from '@taiga-ui/addon-doc';
import {TuiLink, TuiNotification} from '@taiga-ui/core';
import {Directive, input} from '@angular/core';

@Directive({selector: '[tuiDisabled]', inputs: ['tuiDisabled']})
export class TuiDisabledDirective {
    private disabled = false;

    set tuiDisabled(value: boolean) {
        this.disabled = value;
    }
}

@Directive({selector: 'tr[tuiFont]'})
export class TuiFont {
    readonly tuiFont = input('');
}

export function assets(path: TemplateStringsArray): string {
    return `./assets/${path.join('')}`;
}

export const TuiDemo = [
    ...TuiAddonDoc,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    TuiLink,
    TuiNotification,
    NgSwitch,
    NgSwitchCase,
    NgSwitchDefault,
    AsyncPipe,
    NgForOf,
    NgIf,
    TuiDisabledDirective,
] as const;
