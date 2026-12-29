import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {TuiInputCardGroup} from '@taiga-ui/addon-commerce';
import {TuiTable} from '@taiga-ui/addon-table';
import {type TuiDay} from '@taiga-ui/cdk';
import {
    TuiButton,
    TuiCell,
    TuiCellResponsive,
    TuiCellStretch,
    TuiCheckbox,
    TuiInput,
    TuiLink,
    TuiRadio,
    TuiTitle,
} from '@taiga-ui/core';
import {
    TuiAvatar,
    TuiBadge,
    TuiChevron,
    TuiChip,
    TuiDataListWrapper,
    TuiInputChip,
    TuiInputDateMulti,
    TuiInputNumber,
    TuiInputRange,
    TuiInputSlider,
    TuiMultiSelect,
    TuiProgressBar,
    TuiSelect,
    TuiStatus,
    TuiSwitch,
    TuiTextarea,
} from '@taiga-ui/kit';

@Component({
    imports: [
        FormsModule,
        TuiAvatar,
        TuiBadge,
        TuiButton,
        TuiCell,
        TuiCellResponsive,
        TuiCellStretch,
        TuiCheckbox,
        TuiChevron,
        TuiChip,
        TuiDataListWrapper,
        TuiInput,
        TuiInputCardGroup,
        TuiInputChip,
        TuiInputDateMulti,
        TuiInputNumber,
        TuiInputRange,
        TuiInputSlider,
        TuiLink,
        TuiMultiSelect,
        TuiProgressBar,
        TuiRadio,
        TuiSelect,
        TuiStatus,
        TuiSwitch,
        TuiTable,
        TuiTextarea,
        TuiTitle,
    ],
    templateUrl: './components-table-cell-gallery.component.html',
    styleUrl: './components-table-cell-gallery.component.less',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TuiTableCellGallery {
    protected readonly selected = signal(false);
    protected readonly reviewing = signal(false);
    protected readonly score = signal<number | null>(8);
    protected readonly projects = [
        {name: 'Проект А', points: 86},
        {name: 'Проект Б', points: 94},
    ];

    protected readonly subjects = ['Алгебра', 'Статистика', 'Физика'];
    protected readonly levels = ['s', 'm', 'l'] as const;
    protected readonly heights = ['compact', 'normal', 'spacious'] as const;
    protected readonly format = signal('Очно');
    protected readonly published = signal(false);
    protected readonly details = signal(false);
    protected readonly course = signal('Алгебра');
    protected readonly courses = signal(['Алгебра']);
    protected readonly topics = signal(['Графы', 'Поиск']);
    protected readonly hours = signal(12);
    protected readonly weight = signal(40);
    protected readonly interval = signal<[number, number]>([5, 15]);
    protected readonly dates = signal<readonly TuiDay[]>([]);
    protected readonly card = signal(null);
    protected readonly note = signal('Поясните выбор метода.');
    protected readonly group = signal('ПИ-24');
    protected readonly cells = [
        {
            title: 'Текст',
            header: 'Тема проекта',
            good: '«Анализ расходов кампуса». Длинное название переносится на следующую строку.',
            bad: '«Анализ…» скрывает часть, по которой различаются проекты.',
        },
        {
            title: 'Число',
            header: 'Балл из 100',
            good: 'В\u00A0столбце «Балл из 100» значения 8, 24 и\u00A0100 выровнены вправо.',
            bad: 'Записи «8 баллов» и\u00A0«24/100» в\u00A0одном столбце трудно сравнить.',
        },
        {
            title: 'Дата',
            header: 'Срок сдачи',
            good: '«12 мая 2026». Для сдачи с\u00A0точностью до минуты добавьте время и\u00A0укажите часовой пояс в\u00A0заголовке.',
            bad: '«Вчера» меняет смысл, когда преподаватель открывает выгрузку позже.',
        },
        {
            title: 'Ссылка',
            header: 'Материалы',
            good: '«Отчёт по практике» открывает соответствующую работу.',
            bad: 'По нескольким ссылкам «Открыть» без контекста трудно понять, куда они ведут.',
        },
        {
            title: 'Пользователь',
            header: 'Студент',
            good: '«Анна Волкова», ниже\u00A0— «ПИ-24». Группа помогает различить однофамильцев.',
            bad: 'Инициалы на аватаре могут совпасть у\u00A0нескольких студентов.',
        },
        {
            title: 'Статус',
            header: 'Проверка',
            good: '«На проверке». Цвет метки помогает найти похожие работы.',
            bad: 'Один жёлтый кружок может означать и\u00A0ожидание, и\u00A0просрочку.',
        },
        {
            title: 'Прогресс',
            header: 'Задания',
            good: '«Сдано 3 из 5 заданий». Полоса показывает долю выполненного.',
            bad: '«60%» без пояснения можно принять за оценку.',
        },
        {
            title: 'Выбор',
            header: 'Получатель напоминания',
            good: 'Флажок с\u00A0доступным именем «Выбрать Анну Волкову» отмечает адресата.',
            bad: 'Если щелчок по строке одновременно открывает работу и\u00A0меняет выбор, легко добавить лишнего адресата.',
        },
        {
            title: 'Действие',
            header: 'Работа Анны Волковой',
            good: 'Кнопка «Проверить» открывает работу Анны Волковой. Название действия остаётся рядом с работой.',
            bad: 'Ряд одинаково заметных кнопок затрудняет поиск основного действия.',
        },
        {
            title: 'Редактирование',
            header: 'Балл из 10',
            good: 'Поле «Балл Анны Волковой» сохраняет введённое значение при ошибке.',
            bad: 'Если закрыть поле сразу после ввода, преподаватель может принять ошибку сохранения за успех.',
        },
        {
            title: 'Нет значения',
            header: 'Оценка',
            good: '«Не проверено» объясняет отсутствие оценки. Ноль означает выставленный балл.',
            bad: 'Если заменить пропуск нулём, он исказит средний балл.',
        },
        {
            title: 'Заголовок и подпись',
            header: 'Занятие',
            good: 'Вынесите место и формат на вторую строку. Названия дисциплин легче сравнить.',
            bad: 'Если аудитория нужна для сортировки, ей нужен отдельный столбец.',
        },
        {
            title: 'Адаптивная ячейка',
            header: 'Руководитель',
            good: 'В узком столбце оставьте место имени и доступ к связи.',
            bad: 'Не скрывайте единственную ссылку при уменьшении ширины.',
        },
        {
            title: 'Ячейка с растяжением',
            header: 'Рецензии',
            good: 'Поставьте счётчик рядом с названием очереди.',
            bad: 'Число без подписи можно принять за оценку.',
        },
        {
            title: 'Метки',
            header: 'Темы проекта',
            good: 'Покажите короткие признаки, по которым ищут проекты.',
            bad: 'Предложение внутри метки плохо помещается на узком экране.',
        },
        {
            title: 'Единственный выбор',
            header: 'Формат защиты',
            good: 'Объедините взаимоисключающие варианты в группу переключателей.',
            bad: 'Два флажка позволили бы выбрать оба формата.',
        },
        {
            title: 'Переключатель',
            header: 'Доступ к записи',
            good: 'Показывайте текущее состояние сразу после переключения.',
            bad: 'Если нужно подтверждение, используйте отдельное действие.',
        },
        {
            title: 'Раскрытие',
            header: 'Этапы проекта',
            good: 'Оставьте детали рядом с заданием.',
            bad: 'Не прячьте в раскрытии срок, по которому сравнивают строки.',
        },
        {
            title: 'Короткий ввод',
            header: 'Группа',
            good: 'Для короткого кода достаточно одной строки.',
            bad: 'Числовое поле потеряет буквы в коде группы.',
        },
        {
            title: 'Многострочный ввод',
            header: 'Рецензия',
            good: 'Дайте прочитать отзыв до конца и исправить его.',
            bad: 'Однострочное поле скрывает начало длинной рецензии.',
        },
        {
            title: 'Число с шагом',
            header: 'Нагрузка, ч',
            good: 'Шаг в два часа соответствует одному занятию в этом расписании.',
            bad: 'Шаг кнопок сам по себе не проверяет кратность введённого числа.',
        },
        {
            title: 'Ввод меток',
            header: 'Ключевые слова',
            good: 'Разделите слова на метки, чтобы удалять их по одной.',
            bad: 'Для закрытого справочника предложите выбор из списка.',
        },
        {
            title: 'Выбор из списка',
            header: 'Дисциплина',
            good: 'Предложите одну дисциплину из учебного плана.',
            bad: 'Свободный ввод создаёт разные написания одного названия.',
        },
        {
            title: 'Множественный выбор',
            header: 'Зачтённые дисциплины',
            good: 'Оставьте выбранные дисциплины видимыми после закрытия списка.',
            bad: 'Один счётчик не позволяет проверить состав выбора.',
        },
        {
            title: 'Число и ползунок',
            header: 'Вес проекта, %',
            good: 'Для точной настройки оставьте возможность ввести число.',
            bad: 'С одним ползунком трудно выставить точный процент.',
        },
        {
            title: 'Диапазон',
            header: 'Размер команды, человек',
            good: 'Покажите обе границы допустимого размера группы.',
            bad: 'Одно число не объясняет, минимум это или максимум.',
        },
        {
            title: 'Несколько дат',
            header: 'Консультации',
            good: 'Выберите отдельные дни консультаций в календаре.',
            bad: 'Диапазон включил бы дни между консультациями.',
        },
        {
            title: 'Недоступное действие',
            header: 'Заявка на пересдачу',
            good: 'Объясните, почему нельзя подать заявку и когда откроется запись.',
            bad: 'По одной серой кнопке причину ограничения не понять.',
        },
        {
            title: 'Группа полей',
            header: 'Карта для оплаты · демо',
            good: 'Поля номера и срока действия относятся к одной карте. В этом примере используйте только тестовые данные.',
            bad: 'Не выводите платёжные реквизиты в общей ведомости.',
        },
        {
            title: 'Контекстные действия',
            header: 'Отчёт Анны Волковой',
            good: 'Подпишите меню так, чтобы было понятно, к чьей работе относятся команды.',
            bad: 'Без имени студента одинаковые кнопки трудно различить с клавиатуры.',
        },
    ] as const;
}
