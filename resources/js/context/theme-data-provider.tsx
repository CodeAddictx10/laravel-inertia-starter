import setGlobalColorTheme from '@/lib/theme-color';
import { router, usePage } from '@inertiajs/react';
import { createContext, ReactNode, useContext, useEffect } from 'react';

interface ThemeContextType {
    color: string;
    mode: Theme;
    colors: Array<string>;
    setThemeColor: (color: string) => void;
    setThemeMode: (mode: Theme) => void;
    toggleMode: () => void;
}

interface PageProps {
    theme: {
        color: string;
        mode: Theme;
        colors: Array<string>;
    };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
    children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    const { theme } = usePage().props;
    const { color, mode, colors } = theme as PageProps['theme'];

    useEffect(() => {
        setGlobalColorTheme(mode, color as ThemeColors);
    }, [color, mode]);

    const setThemeColor = (newColor: string) => {
        router.post(
            '/theme/color',
            { color: newColor },
            {
                preserveScroll: true,
                // preserveState: true,
            },
        );
    };

    const setThemeMode = (newMode: Theme) => {
        router.post(
            '/theme/mode',
            { mode: newMode },
            {
                preserveScroll: true,
                // preserveState: true,
            },
        );
    };

    const toggleMode = () => {
        setThemeMode(mode === 'light' ? 'dark' : 'light');
    };

    return (
        <ThemeContext.Provider
            value={{
                color,
                mode,
                colors,
                setThemeColor,
                setThemeMode,
                toggleMode,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme(): ThemeContextType {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
}
