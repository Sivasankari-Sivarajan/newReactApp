import { useTheme } from './ThemeProvider';

export default function ToggleTheme() {
    const { theme, toggleTheme } = useTheme();

    return (
        <div>
            <button onClick={toggleTheme}>
                Theme Switcher: {theme === "light" ? "Dark Mode" : "Light Mode"}
            </button>
        </div>
    );
}