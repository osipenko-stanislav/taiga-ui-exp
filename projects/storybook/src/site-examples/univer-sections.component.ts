import {OtusMotionDirective} from '@otus-ui/core';
import {ChangeDetectionStrategy, Component, computed, input, signal} from '@angular/core';
import {TuiButton, TuiLink} from '@taiga-ui/core';
import {TuiAccordion, TuiBadge} from '@taiga-ui/kit';

@Component({
    selector: 'otus-univer-sections',
    imports: [TuiAccordion, TuiBadge, OtusMotionDirective, TuiButton, TuiLink],
    templateUrl: './univer-sections.component.html',
    styleUrl: './univer-sections.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TuiUniverSections {
    public readonly section = input<
        | 'hero'
        | 'hero-media'
        | 'hero-background'
        | 'heading'
        | 'news'
        | 'team'
        | 'roadmap'
        | 'grid'
        | 'split'
        | 'beam'
        | 'stairs'
        | 'gallery'
        | 'partners'
        | 'faq'
        | 'map'
        | 'contact'
        | 'footer'
    >('hero');
    public readonly openQuestions = input(false);
    public readonly alternateGallery = input(false);

    protected readonly category = signal('Все');
    protected readonly campus = signal(0);
    protected readonly categories = [
        'Все',
        'Студенческие сборные',
        'Исследования',
        'Пресс-релизы',
        'Мероприятия',
    ];
    protected readonly news = [
        {
            category: 'Исследования',
            date: '2025-02-17',
            title: 'Центральный университет составил портрет инвестора-2025',
            description:
                'Лаборатория инвестиционных исследований изучила, как изменился портрет инвестора к началу 2025 года.',
        },
        {
            category: 'Студенческие сборные',
            date: '2025-02-17',
            title: 'Студенческие команды',
            description: 'Команды Центрального университета и их проекты.',
        },
        {
            category: 'Мероприятия',
            date: '2025-02-17',
            title: 'Мероприятия Центрального университета',
            description: 'Встречи с преподавателями и знакомство с программами.',
        },
    ];
    protected readonly filteredNews = computed(() =>
        this.category() === 'Все'
            ? this.news
            : this.news.filter((item) => item.category === this.category()),
    );
    protected readonly team = [
        'Алгоритмы и основы данных',
        'Разработка',
        'Бизнес и аналитика',
    ];
    protected readonly tracks = [
        'Разработка',
        'Искусственный интеллект',
        'Бизнес и аналитика',
        'Дизайн',
    ];
    protected readonly photos = [
        {file: 'restaurant-1.jpg', alt: 'Лаунж-зона'},
        {file: 'restaurant-2.jpg', alt: 'Общая кухня'},
        {file: 'card.jpg', alt: 'Пространство для встреч'},
        {file: 'road-illustration.jpg', alt: ''},
        {file: 'restaurant-2.jpg', alt: 'Общая кухня'},
        {file: 'restaurant-1.jpg', alt: 'Лаунж-зона'},
        {file: 'card.jpg', alt: 'Пространство для встреч'},
    ];
    protected readonly questions = [
        {
            title: 'Как поступить в Центральный университет?',
            answer: 'Условия поступления и сроки опубликованы на странице образовательной программы.',
        },
        {
            title: 'Как получить грант на обучение?',
            answer: 'Подайте заявку на грантовый конкурс и пройдите его этапы.',
        },
        {
            title: 'Какие направления можно выбрать?',
            answer: 'Изучите направления бакалавриата и выберите подходящую программу.',
        },
        {
            title: 'Где проходит обучение?',
            answer: 'Кампус Центрального университета находится в Москве.',
        },
        {
            title: 'Как связаться с приёмной комиссией?',
            answer: 'Напишите на apply@centraluniversity.ru.',
        },
    ];
    protected readonly campuses = [
        {
            title: 'Центральный университет',
            address: 'ул. Тверская, д. 7, м. «Охотный ряд»',
        },
        {title: 'Кампус', address: 'ул. Гашека, д. 7, стр. 1, м. «Маяковская»'},
        {title: 'Космос', address: 'ул. Гашека, д. 12, стр. 8'},
        {title: 'Салют', address: 'ул. Профсоюзная, д. 154, корп. 3'},
        {title: 'Байкал', address: 'ул. Сельскохозяйственная, д. 15/1, корп. 2'},
    ];
    protected readonly mapLink = computed(
        () =>
            'https://yandex.ru/maps/?text=' +
            encodeURIComponent('Москва, ' + this.campuses[this.campus()]?.address),
    );
}
