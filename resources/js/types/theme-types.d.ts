type ThemeColors = "Default" | "Twitter" | "Supabase" | "Vercel";

interface ThemeColorStateParams {
    themeColor: ThemeColors;
    setThemeColor: React.Dispatch<React.SetStateAction<ThemeColors>>;
}

type Theme = "light" | "dark";
