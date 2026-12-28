import {Component} from '@angular/core';
import {type Routes} from '@angular/router';
import {tuiRouteDialog} from '@taiga-ui/kit';

@Component({
    template: '<p>Диалоговый маршрут Storybook</p>',
})
class RoutableDialog {}

export const STORYBOOK_ROUTES: Routes = [
    tuiRouteDialog(async () => ({default: RoutableDialog}), {path: 'path/to/lazy'}),
    tuiRouteDialog(RoutableDialog, {path: 'path/to/eager'}),
    tuiRouteDialog(RoutableDialog, {path: 'path/to/named-outlet', outlet: 'myOutlet'}),
    {path: '**', children: []},
];
