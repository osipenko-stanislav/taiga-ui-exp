// Generated from demo/src/pages/components/carousel/examples/5/index.ts. Edit the demo source instead.
import {Component} from '@angular/core';
import {changeDetection} from '../example/compat';
import {encapsulation} from '../example/compat';
import {TuiCarousel} from '@taiga-ui/core';
import {TuiAvatar, TuiAvatarLabeled} from '@taiga-ui/kit';
@Component({
    imports: [TuiAvatar, TuiAvatarLabeled, TuiCarousel],
    templateUrl: './components-carousel-example5.component.html',
    encapsulation,
    changeDetection,
})
export default class Example {
    protected readonly items = [
        {
            label: 'Alex Inkin',
            avatar: 'https://avatars.githubusercontent.com/u/11832552',
        },
        {
            label: 'Vladimir Potekhin',
            avatar: 'https://avatars.githubusercontent.com/u/46284632',
        },
        {
            label: 'Nikita Barsukov',
            avatar: 'https://avatars.githubusercontent.com/u/35179038',
        },
        {
            label: 'Max Ivanov',
            avatar: 'https://avatars.githubusercontent.com/u/12021443',
        },
        {
            label: 'German Panov',
            avatar: 'https://avatars.githubusercontent.com/u/87331898',
        },
    ];
}
