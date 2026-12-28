import {ChangeDetectionStrategy, Component, input, model} from '@angular/core';

export interface GalleryItem {
    readonly type: 'image' | 'video';
    readonly src: string;
    readonly poster?: string;
    readonly title: string;
    readonly alt?: string;
}

@Component({
    selector: 'otus-gallery-story',
    templateUrl: './gallery.component.html',
    styleUrl: './gallery.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryStory {
    readonly items = input.required<readonly GalleryItem[]>();
    readonly autoplay = input(false);
    readonly label = input.required<string>();
    readonly index = model(0);
}
