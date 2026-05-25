import UseLocalStorage from "../hooks/useLocalStorage";

import './theme.css';

export default function ThemeChanger() {
    const [theme, setTheme] = UseLocalStorage('theme', 'light');

    function toggleTheme() {
        setTheme((prevTheme) => prevTheme === 'light' ? 'dark' : 'light')
    }

    return (
        <div className="ligh-dark-mode" data-theme={theme}>
            <div className="container">
                <button onClick={() => toggleTheme()}>Toggle Theme</button>
                <p>Current theme: {theme}</p>
            </div>
        </div>
    )
}