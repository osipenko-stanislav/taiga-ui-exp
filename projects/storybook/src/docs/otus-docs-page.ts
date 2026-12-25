import * as React from 'react';
import {ArgTypes, DocsContext, Source, Story, useOf} from '@storybook/addon-docs/blocks';
import {GLOBALS_UPDATED} from 'storybook/internal/core-events';

import {type ApiProperty, type ExampleGroup, OTUS_PAGE_METADATA} from './page-metadata';
import figmaLogo from '../../../icons/assets/Figma Logo Full Color.svg';

const h = React.createElement;
const statePattern =
    /--(?:disabled|loading|hover|active|focus|invalid|valid|checked|indeterminate|readonly)/;
const labels: Readonly<Record<string, string>> = {
    Sizes: 'Размеры',
    Appearance: 'Оформление',
    Icons: 'Иконки',
    'Options with DI': 'Настройки по умолчанию',
    Vertical: 'Вертикальная кнопка',
    'Two labels': 'Две подписи',
    Link: 'Ссылка',
    Label: 'Метка',
    Playground: 'Playground',
    Secondary: 'Второстепенная',
    Disabled: 'Недоступна',
    Loading: 'Загрузка',
    'With Icons': 'С иконками',
    Hover: 'Наведение',
    Active: 'Нажатие',
    Focus: 'Фокус с клавиатуры',
};

function FigmaMark(): React.ReactElement {
    return h('img', {
        src: `data:image/svg+xml,${encodeURIComponent(figmaLogo)}`,
        width: 18,
        height: 18,
        alt: '',
        'aria-hidden': true,
    });
}

function getButtonSource(storyName: string): string {
    const attributes: Readonly<Record<string, string>> = {
        Secondary: 'appearance="secondary"',
        Disabled: 'disabled',
        Loading: 'loading',
        'With Icons':
            'iconStart="@otus.outline.plus-lined" iconEnd="@otus.outline.arrow-right-lined"',
        Hover: 'state="hover"',
        Active: 'state="active"',
        Focus: 'focus',
    };
    const attribute = attributes[storyName];

    return `<button tuiButton type="button"${attribute ? ` ${attribute}` : ''}>${
        labels[storyName] ?? storyName
    }</button>`;
}

function SourceBlock({sourceCode}: {sourceCode: string}): React.ReactElement {
    const [open, setOpen] = React.useState(false);
    const [copied, setCopied] = React.useState(false);
    const codeRef = React.useRef<HTMLElement | null>(null);
    const copyTextRef = React.useRef<HTMLElement | null>(null);

    const copyCode = async (): Promise<void> => {
        const code = codeRef.current;

        if (!code && !copyTextRef.current) {
            return;
        }

        try {
            const text = copyTextRef.current?.textContent ?? code?.innerText ?? '';
            const clipboard = window.top?.navigator.clipboard ?? navigator.clipboard;

            await clipboard.writeText(text);
        } catch {
            // Clipboard can be unavailable in an embedded Storybook frame.
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return h(
        'div',
        {className: 't-otus-docs-page__source'},
        open
            ? h('div', {ref: codeRef}, h(Source, {code: sourceCode, language: 'html'}))
            : null,
        h(
            'div',
            {className: 't-otus-docs-page__source-actions'},
            h(
                'button',
                {
                    type: 'button',
                    className: 't-otus-docs-page__source-toggle',
                    'aria-expanded': open,
                    onClick: () => setOpen((value) => !value),
                },
                open ? 'Скрыть код' : 'Показать код',
            ),
            h(
                'button',
                {
                    type: 'button',
                    className: 't-otus-docs-page__source-copy',
                    onClick: copyCode,
                },
                copied ? 'Скопировано' : 'Скопировать код',
            ),
        ),
        h('span', {ref: copyTextRef, hidden: true}, sourceCode),
    );
}

function ApiTable({api}: {api: readonly ApiProperty[]}): React.ReactElement {
    return h(
        'table',
        {className: 't-otus-docs-page__api', 'aria-label': 'API компонента'},
        h(
            'thead',
            null,
            h(
                'tr',
                null,
                ...['Свойство', 'Тип', 'По умолчанию', 'Описание'].map((label) =>
                    h('th', {key: label, scope: 'col'}, label),
                ),
            ),
        ),
        h(
            'tbody',
            null,
            ...api.map(({name, type, defaultValue, description}) =>
                h(
                    'tr',
                    {key: name},
                    h('th', {scope: 'row'}, h('code', null, name)),
                    h('td', null, h('code', null, type)),
                    h('td', null, h('code', null, defaultValue)),
                    h('td', null, description),
                ),
            ),
        ),
    );
}

function useActiveSection(selector: string, destination: string): string {
    const [active, setActive] = React.useState('');

    React.useEffect(() => {
        if (!selector) {
            return;
        }

        const sections = Array.from(document.querySelectorAll<HTMLElement>(selector));
        const last = sections.at(-1);
        const update = (): void => {
            const current = sections
                .filter((section) => section.getBoundingClientRect().top <= 96)
                .at(-1);
            // Several short sections can share the same final scroll position.
            const atEnd =
                last && last.getBoundingClientRect().bottom <= window.innerHeight;
            const linked =
                atEnd &&
                sections.find(
                    (section) =>
                        '#' + section.id === destination &&
                        section.getBoundingClientRect().top >= 0,
                );
            const target = linked || (atEnd ? last : (current ?? sections[0]));

            setActive(target ? '#' + target.id : '');
        };
        let observer: IntersectionObserver;
        const observe = (): void => {
            observer?.disconnect();
            const bottom = Math.max(0, window.innerHeight - 96);
            observer = new IntersectionObserver(update, {
                rootMargin: `0px 0px -${bottom}px 0px`,
            });
            sections.forEach((section) => observer.observe(section));
        };
        const endObserver = new IntersectionObserver(update, {threshold: 1});

        if (last) {
            endObserver.observe(last);
        }
        observe();
        window.addEventListener('resize', observe);
        update();

        return () => {
            window.removeEventListener('resize', observe);
            observer.disconnect();
            endObserver.disconnect();
        };
    }, [selector, destination]);

    return active;
}

export function OtusDocsPage(): React.ReactElement {
    const context = React.useContext(DocsContext);
    const {preparedMeta} = useOf('meta', ['meta']);
    const stories = context.componentStories();
    const primary = stories[0];
    const metadata = {
        ...preparedMeta.parameters.otus,
        ...OTUS_PAGE_METADATA[preparedMeta.id],
    };
    const titleParts = preparedMeta.title
        .split('/')
        .filter((part) => !['Controls', 'Настройки'].includes(part));
    const title = metadata.title ?? titleParts.at(-1) ?? 'Компонент';
    const hasControls = Boolean(
        primary &&
        !primary.parameters.controls?.disable &&
        Object.values(primary.argTypes).some((arg) => arg.control),
    );
    const api: readonly ApiProperty[] = metadata.api ?? [];
    const references: readonly {title: string; href: string}[] =
        metadata.references ?? [];
    const showApi = api.length > 0 || hasControls;
    const metadataGroups: readonly ExampleGroup[] = metadata.groups ?? [];
    const sections: ReadonlyArray<{
        title: string;
        body: string;
        table?: {
            columns: ReadonlyArray<string>;
            rows: ReadonlyArray<ReadonlyArray<string>>;
        };
    }> = (metadata.sections ?? []).filter(
        (section: unknown) => typeof section === 'object' && section !== null,
    );
    type StoryGroup = {
        id: string;
        title: string;
        description?: string;
        details?: ExampleGroup['stories'];
        stories: typeof stories;
    };
    const groups: StoryGroup[] = metadataGroups.length
        ? metadataGroups
              .map((group, index) => ({
                  id: `group-${index}`,
                  title: group.title,
                  description: group.description,
                  details: group.stories,
                  stories: stories
                      .slice(1)
                      .filter((story) => group.names.includes(story.name)),
              }))
              .filter((group) => group.stories.length)
        : [
              {
                  id: 'variants',
                  title: 'Варианты и композиции',
                  stories: stories
                      .slice(1)
                      .filter((story) => !statePattern.test(story.id)),
              },
              {
                  id: 'states',
                  title: 'Состояния',
                  stories: stories
                      .slice(1)
                      .filter((story) => statePattern.test(story.id)),
              },
          ].filter((group) => group.stories.length);
    const [copyStatus, setCopyStatus] = React.useState('');
    const [mode, setMode] = React.useState<Record<string, unknown>>(() =>
        primary ? context.getStoryContext(primary).globals : {},
    );
    const figmaUrl =
        metadata.figmaUrl ??
        (preparedMeta.parameters.design?.type === 'figma'
            ? preparedMeta.parameters.design.url
            : null);
    const tocItems: ReadonlyArray<{
        href: string;
        label: string;
        children?: readonly {href: string; label: string}[];
    }> = [
        ...(primary ? [{href: '#overview', label: 'Обзор'}] : []),
        ...sections.map((section, index) => ({
            href: `#guide-${index}`,
            label: section.title,
        })),
        ...groups.map((group) => ({
            href: `#${group.id}`,
            label: group.title,
            children: group.stories.map((story) => ({
                href: `#${story.id}`,
                label: labels[story.name] ?? story.name,
            })),
        })),
        ...(showApi ? [{href: '#api', label: 'API компонента'}] : []),
        ...(references.length ? [{href: '#references', label: 'Материалы'}] : []),
        ...(metadata.related?.length
            ? [{href: '#related', label: 'Смотрите также'}]
            : []),
    ];

    // Storybook's base URL points outside the preview iframe.
    const previewUrl = window.location.pathname + window.location.search;
    const [destination, setDestination] = React.useState(window.location.hash);
    const active = useActiveSection(
        tocItems.map(({href}) => href).join(','),
        destination,
    );

    const navigate = (event: React.MouseEvent<HTMLAnchorElement>): void => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }

        const {hash} = event.currentTarget;
        const target = document.getElementById(hash.slice(1));

        if (target) {
            // Hash navigation lets Storybook reset the iframe scroll position.
            event.preventDefault();
            target.scrollIntoView();
            setDestination(hash);
        }
    };

    React.useEffect(() => {
        const onGlobals = ({globals}: {globals: Record<string, unknown>}): void =>
            setMode(globals);
        context.channel.on(GLOBALS_UPDATED, onGlobals);
        return () => {
            context.channel.off(GLOBALS_UPDATED, onGlobals);
        };
    }, [context]);

    const copyLink = async (): Promise<void> => {
        try {
            const url = new URL(window.location.href);
            url.pathname = url.pathname.replace(/iframe[.]html$/, '');
            url.search = '';
            url.searchParams.set('path', '/docs/' + preparedMeta.id + '--docs');
            await navigator.clipboard.writeText(url.href);
            setCopyStatus('Ссылка скопирована');
        } catch {
            setCopyStatus('Не удалось скопировать. Скопируйте адрес из браузера.');
        }
    };

    const renderStory = (
        story: NonNullable<typeof primary>,
        main = false,
    ): React.ReactElement => {
        const {parameters} = context.getStoryContext(story);
        const source = parameters.docs?.source?.code;

        return h(
            'div',
            {
                className: 't-otus-docs-page__story',
                'data-catalog-kind': parameters.catalog?.kind,
            },
            h(Story, {
                of: story.moduleExport,
                inline: true,
                __primary: main,
                __forceInitialArgs: !main,
            }),
            h(SourceBlock, {
                sourceCode:
                    typeof source === 'string' && source.trim()
                        ? source
                        : getButtonSource(story.name),
            }),
        );
    };

    return h(
        'div',
        {
            className: 't-otus-docs-page sb-unstyled',
            tuiTheme: mode.theme === 'dark' ? 'dark' : 'light',
            'data-brand': typeof mode.brand === 'string' ? mode.brand : 'otus-tech',
        },
        h(
            'div',
            {className: 't-page-shell'},
            h(
                'main',
                {className: 't-page-shell__main'},
                h(
                    'header',
                    {className: 't-page-shell__header'},
                    h(
                        'div',
                        null,
                        h(
                            'div',
                            {className: 't-otus-docs-page__title'},
                            h('h1', null, title),
                            metadata.status
                                ? h(
                                      'span',
                                      {
                                          className:
                                              't-otus-docs-page__status t-otus-docs-page__status--' +
                                              metadata.status,
                                      },
                                      metadata.status === 'stable'
                                          ? 'Stable'
                                          : 'Experimental',
                                  )
                                : null,
                        ),
                        metadata.description
                            ? h(
                                  'p',
                                  {className: 't-page-shell__description'},
                                  metadata.description,
                              )
                            : null,
                    ),
                    h(
                        'div',
                        {className: 't-page-shell__actions'},
                        metadata.sourceUrl
                            ? h(
                                  'a',
                                  {
                                      className:
                                          't-page-shell__action t-page-shell__action--link',
                                      href: metadata.sourceUrl,
                                      target: '_blank',
                                      rel: 'noreferrer',
                                      title: 'Исходный код',
                                  },
                                  'Исходники',
                              )
                            : null,
                        metadata.usageUrl
                            ? h(
                                  'a',
                                  {
                                      className:
                                          't-page-shell__action t-page-shell__action--link',
                                      href: metadata.usageUrl,
                                      target: '_blank',
                                      rel: 'noreferrer',
                                      title: 'Документация Taiga',
                                  },
                                  'Документация',
                              )
                            : null,
                        metadata.accessibilityUrl
                            ? h(
                                  'a',
                                  {
                                      className:
                                          't-page-shell__action t-page-shell__action--link',
                                      href: metadata.accessibilityUrl,
                                      target: '_blank',
                                      rel: 'noreferrer',
                                  },
                                  'Доступность',
                              )
                            : null,
                        h(
                            'button',
                            {
                                className:
                                    't-page-shell__action t-page-shell__action--icon',
                                onClick: copyLink,
                                type: 'button',
                                'aria-label': 'Копировать ссылку на страницу',
                                title: 'Копировать ссылку',
                            },
                            h(
                                'svg',
                                {
                                    width: 18,
                                    height: 18,
                                    viewBox: '0 0 24 24',
                                    fill: 'none',
                                    stroke: 'currentColor',
                                    strokeWidth: 1.6,
                                    'aria-hidden': true,
                                },
                                h('rect', {x: 8, y: 8, width: 12, height: 12, rx: 2}),
                                h('path', {d: 'M16 8V4H4v12h4'}),
                            ),
                        ),
                        figmaUrl
                            ? h(
                                  'a',
                                  {
                                      className:
                                          't-page-shell__action t-page-shell__action--icon',
                                      href: figmaUrl,
                                      target: '_blank',
                                      rel: 'noreferrer',
                                      'aria-label': 'Открыть макет в Figma',
                                      title: 'Открыть макет в Figma',
                                  },
                                  FigmaMark(),
                              )
                            : h(
                                  'span',
                                  {title: 'Макет ещё не привязан'},
                                  h(
                                      'button',
                                      {
                                          className:
                                              't-page-shell__action t-page-shell__action--icon',
                                          disabled: true,
                                          type: 'button',
                                          'aria-label': 'Figma: макет ещё не привязан',
                                          title: 'Макет Figma ещё не привязан',
                                      },
                                      FigmaMark(),
                                  ),
                              ),
                        h(
                            'span',
                            {role: 'status', className: 't-otus-docs-page__copy-status'},
                            copyStatus,
                        ),
                    ),
                ),
                h(
                    'nav',
                    {
                        className: 't-otus-docs-page__toc',
                        'aria-label': 'На этой странице',
                    },
                    h(
                        'p',
                        {className: 't-otus-docs-page__toc-title'},
                        'На этой странице',
                    ),
                    h(
                        'ul',
                        null,
                        ...tocItems.map((item) =>
                            h(
                                'li',
                                {key: item.href},
                                h(
                                    'a',
                                    {
                                        href: previewUrl + item.href,
                                        target: '_self',
                                        onClick: navigate,
                                        className:
                                            active === item.href
                                                ? 'is-active'
                                                : undefined,
                                        'aria-current':
                                            active === item.href ? 'location' : undefined,
                                    },
                                    item.label,
                                ),
                                item.children?.length
                                    ? h(
                                          'ul',
                                          null,
                                          ...item.children.map((child) =>
                                              h(
                                                  'li',
                                                  {key: child.href},
                                                  h(
                                                      'a',
                                                      {
                                                          href: previewUrl + child.href,
                                                          target: '_self',
                                                          onClick: navigate,
                                                      },
                                                      child.label,
                                                  ),
                                              ),
                                          ),
                                      )
                                    : null,
                            ),
                        ),
                    ),
                ),
                h(
                    'div',
                    {className: 't-page-shell__content'},
                    primary
                        ? h(
                              'section',
                              {id: 'overview'},
                              h('h2', null, 'Обзор'),
                              h(
                                  'div',
                                  {className: 't-otus-docs-page__preview'},
                                  renderStory(primary, true),
                              ),
                          )
                        : null,
                    ...sections.map((section, index) =>
                        h(
                            'section',
                            {id: `guide-${index}`, key: `guide-${index}`},
                            h('h2', null, section.title),
                            h(
                                'p',
                                {className: 't-otus-docs-page__guide-body'},
                                section.body,
                            ),
                            section.table
                                ? h(
                                      'table',
                                      {className: 't-otus-docs-page__tokens'},
                                      h(
                                          'thead',
                                          null,
                                          h(
                                              'tr',
                                              null,
                                              ...section.table.columns.map((column) =>
                                                  h('th', {key: column}, column),
                                              ),
                                          ),
                                      ),
                                      h(
                                          'tbody',
                                          null,
                                          ...section.table.rows.map((row, rowIndex) =>
                                              h(
                                                  'tr',
                                                  {key: rowIndex},
                                                  ...row.map((cell, cellIndex) =>
                                                      h('td', {key: cellIndex}, cell),
                                                  ),
                                              ),
                                          ),
                                      ),
                                  )
                                : null,
                        ),
                    ),
                    ...groups.map((group) =>
                        h(
                            'section',
                            {id: group.id, key: group.id},
                            h('h2', null, group.title),
                            group.description
                                ? h(
                                      'p',
                                      {className: 't-otus-docs-page__group-description'},
                                      group.description,
                                  )
                                : null,
                            h(
                                'div',
                                {className: 't-otus-docs-page__examples'},
                                ...group.stories.map((story) =>
                                    h(
                                        'article',
                                        {key: story.id, id: story.id},
                                        h('h3', null, labels[story.name] ?? story.name),
                                        group.details?.[story.name]?.description
                                            ? h(
                                                  'p',
                                                  {
                                                      className:
                                                          't-otus-docs-page__group-description',
                                                  },
                                                  group.details[story.name]?.description,
                                              )
                                            : null,
                                        renderStory(story),
                                    ),
                                ),
                            ),
                        ),
                    ),
                    showApi
                        ? h(
                              'section',
                              {id: 'api'},
                              h('h2', null, 'API компонента'),
                              h(
                                  'p',
                                  {className: 't-otus-docs-page__hint'},
                                  api.length
                                      ? 'Типы и значения по умолчанию в примере Storybook.'
                                      : 'Свойства, типы и значения по умолчанию.',
                              ),
                              api.length
                                  ? h(ApiTable, {api})
                                  : h(
                                        'div',
                                        {className: 't-otus-docs-page__controls'},
                                        h(ArgTypes, {of: primary!.moduleExport}),
                                    ),
                          )
                        : null,
                    references.length
                        ? h(
                              'section',
                              {id: 'references'},
                              h('h2', null, 'Материалы'),
                              h(
                                  'ul',
                                  null,
                                  ...references.map(({href, title}) =>
                                      h(
                                          'li',
                                          {key: href},
                                          h(
                                              'a',
                                              {href, target: '_blank', rel: 'noreferrer'},
                                              title,
                                          ),
                                      ),
                                  ),
                              ),
                          )
                        : null,
                    metadata.related?.length
                        ? h(
                              'nav',
                              {
                                  id: 'related',
                                  className: 't-page-shell__related',
                                  'aria-label': 'Смотрите также',
                              },
                              h(
                                  'p',
                                  {className: 't-page-shell__related-title'},
                                  'Смотрите также',
                              ),
                              ...metadata.related.map(
                                  (item: {title: string; href: string}) =>
                                      h(
                                          'a',
                                          {
                                              href: item.href,
                                              key: item.href,
                                              target: '_top',
                                          },
                                          item.title,
                                      ),
                              ),
                          )
                        : null,
                ),
            ),
        ),
    );
}
