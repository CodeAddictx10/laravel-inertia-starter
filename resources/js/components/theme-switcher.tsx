import { useTheme } from "@/context/theme-data-provider";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Settings, Moon, Sun } from "lucide-react";

const bgColors = {
  Default: 'bg-blue-950',
  Twitter: 'bg-blue-200',
  Supabase: 'bg-green-200',
  Vercel: 'bg-black',
}

export default function ThemeSwitcher() {
    const { color, mode, colors, setThemeColor, toggleMode } = useTheme();

    return (
        <div className="fixed top-1/2 right-4 -translate-y-1/2 z-50">
            <Popover>
                <PopoverTrigger asChild>
                    <Button variant="secondary" size="icon" className="rounded-full shadow-md">
                        <Settings className="h-5 w-5" />
                        <span className="sr-only">Open theme settings</span>
                    </Button>
                </PopoverTrigger>
                <PopoverContent side="left" align="center" className="w-64">
                    <div className="flex flex-col gap-4">
                        <div>
                            <div className="text-sm font-medium mb-2">Theme color</div>
                            <div className="flex flex-wrap gap-2">
                                {colors.map((c, index) => (
                                    <Button
                                        key={`${c}-${index}`}
                                        onClick={() => setThemeColor(c)}
                                        className={`h-8 w-8 cursor-pointer ${bgColors[c as keyof typeof bgColors]} transition-transform ${
                                            color === c ? 'scale-110 ring-2 ring-ring ring-offset-2' : 'hover:scale-105'
                                        }`}
                                        title={c}
                                        aria-label={`Switch to ${c} theme`}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="text-sm font-medium">Theme mode</div>
                            <Button variant="outline" size="icon" onClick={toggleMode} aria-label="Toggle light/dark mode">
                                {mode === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                            </Button>
                        </div>
                    </div>
                </PopoverContent>
            </Popover>
        </div>
    );
}
