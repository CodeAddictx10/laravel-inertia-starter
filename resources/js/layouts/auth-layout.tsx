import ThemeSwitcher from '@/components/theme-switcher';
import { ThemeProvider } from '@/context/theme-data-provider';
import AuthLayoutTemplate from '@/layouts/auth/auth-simple-layout';

export default function AuthLayout({ children, title, description, ...props }: { children: React.ReactNode; title: string; description: string }) {
    return (
        <ThemeProvider>
            <AuthLayoutTemplate title={title} description={description} {...props}>
                {children}
            </AuthLayoutTemplate>
            <ThemeSwitcher />
        </ThemeProvider>
    );
}
