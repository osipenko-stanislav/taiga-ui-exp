import {ChangeDetectionStrategy, Component, input, type Type} from '@angular/core';

import {TuiExampleHost} from './example-host.directive';

@Component({
    selector: 'tui-example-story',
    imports: [TuiExampleHost],
    templateUrl: './example.component.html',
    styleUrl: './example.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [
        {
            provide: 'Pythons',
            useFactory: () => [
                'John Cleese',
                'Eric Idle',
                'Michael Palin',
                'Graham Chapman',
                'Terry Gilliam',
                'Terry Jones',
            ],
        },
    ],
})
export class TuiExampleStory {
    public readonly example = input.required<Type<unknown>>();
    public readonly pageTitle = input('Компонент');
    public readonly pageDescription = input(
        'Интерактивный пример компонента Taiga UI и OTUS.',
    );
    public readonly figmaUrl = input<string | null>(null);
    public readonly related = input<ReadonlyArray<{title: string; href: string}>>([]);
    public readonly sections = input<ReadonlyArray<'overview' | 'api' | 'variations'>>([
        'overview',
        'variations',
    ]);
    public readonly exampleInputs = input<Record<string, unknown>>({});
}
