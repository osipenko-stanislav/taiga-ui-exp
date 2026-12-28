import {DestroyRef, ElementRef, inject, Injectable} from '@angular/core';
import {TuiTabsDirective, TuiTabsVertical} from '@taiga-ui/kit';

import {measureMotionItem} from './motion-primitives';
import {type OtusMotionSetting} from './motion';

@Injectable()
export class OtusTabsMotionAdapter {
    private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    private readonly tabs = inject(TuiTabsDirective, {self: true});
    private readonly vertical = inject(TuiTabsVertical, {self: true, optional: true});
    private readonly resize = new ResizeObserver(() => this.position());
    private readonly content = new MutationObserver(() => this.observeTabs());
    private readonly theme = new MutationObserver(() => this.refresh());
    private level?: () => OtusMotionSetting;

    constructor() {
        this.host.classList.toggle('t-motion-tabs-vertical', Boolean(this.vertical));
        this.content.observe(this.host, {childList: true, subtree: true});
        for (let node: HTMLElement | null = this.host; node; node = node.parentElement) {
            this.theme.observe(node, {
                attributes: true,
                attributeFilter: ['data-otus-motion', 'dir'],
            });
        }
        this.observeTabs();

        inject(DestroyRef).onDestroy(() => {
            this.resize.disconnect();
            this.content.disconnect();
            this.theme.disconnect();
            this.host.classList.remove('t-motion-tabs-vertical');
            delete this.host.dataset.otusMotionLevel;
            this.clearPosition();
        });
    }

    public update(level: () => OtusMotionSetting): void {
        this.level = level;
        this.refresh();
    }

    private refresh(): void {
        this.host.dataset.otusMotionLevel = this.level?.() ?? 'none';
        this.position();
    }

    private observeTabs(): void {
        this.resize.disconnect();
        this.resize.observe(this.host);
        for (const tab of this.tabs.tabs) {
            this.resize.observe(tab, {box: 'border-box'});
        }
        this.position();
    }

    private position(): void {
        const tab = this.tabs.activeElement;
        const host = this.host;
        if (!tab || host.dataset.otusMotionLevel === 'none') {
            this.clearPosition();
            return;
        }

        const rect = measureMotionItem(host, tab);
        const start = this.vertical
            ? rect.top
            : getComputedStyle(host).direction === 'rtl'
              ? host.clientWidth - rect.right
              : rect.left;

        host.style.setProperty('--otus-tabs-start', start + 'px');
        host.style.setProperty(
            '--otus-tabs-size',
            (this.vertical ? rect.height : rect.width) + 'px',
        );
    }

    private clearPosition(): void {
        this.host.style.removeProperty('--otus-tabs-start');
        this.host.style.removeProperty('--otus-tabs-size');
    }
}
