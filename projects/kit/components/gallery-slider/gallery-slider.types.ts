interface TuiGallerySliderMedia {
    readonly src: string;
    readonly title: string;
}

export type TuiGallerySliderItem = TuiGallerySliderMedia &
    (
        | {readonly type: 'image'; readonly alt: string}
        | {
              readonly type: 'video';
              readonly poster?: string;
              readonly captions?: string;
              readonly captionsLanguage?: string;
          }
    );
