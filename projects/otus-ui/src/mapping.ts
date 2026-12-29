export interface OtusTaigaMapping {
    readonly tokens: Readonly<Record<string, string>>;
    readonly typography: Readonly<Record<string, string>>;
    readonly appearances: Readonly<Record<string, string>>;
}

/** Version-specific Taiga references live here. Semantic OTUS names stay stable. */
export const OTUS_TAIGA_MAPPING: OtusTaigaMapping = {
    tokens: {
        backgroundBase: '--tui-background-base',
        textPrimary: '--tui-text-primary',
        textSecondary: '--tui-text-secondary',
        borderNormal: '--tui-border-normal',
    },
    typography: {
        body: '--tui-typography-body-m',
        heading: '--tui-typography-heading-h5',
    },
    appearances: {
        primary: 'primary',
        secondary: 'secondary',
        negative: 'negative',
    },
};
