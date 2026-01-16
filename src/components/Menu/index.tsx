import { HistoryIcon, HouseIcon, MoonIcon, Settings2Icon, SunIcon, } from 'lucide-react';
import styles from './styles.module.css';
import { useState, useEffect } from 'react';

type AvailableThemes = 'dark' | 'light';

export function Menu() {
    const [theme, setTheme] = useState<AvailableThemes>(() => {
        const stotageTheme = localStorage.getItem('theme') as AvailableThemes || 'dark';
        return stotageTheme;
    });

    const nextThemeIcon = {
        dark: <SunIcon />,
        light: <MoonIcon />,
    };

    function handleThemeChange(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
        event.preventDefault();

        setTheme((prevTheme) => {
            const nextTheme = prevTheme === 'dark' ? 'light' : 'dark';
            return nextTheme;
        });

}

useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}, [theme]); //EXECUTA APENAS QUANDO VALOR DE THEME MUDAR

    return <nav className={styles.menu}>
        <a className={styles.menuLink} href='#' aria-label='Go Home' title='Home'>
            <HouseIcon />
        </a>
        <a className={styles.menuLink} href='#' aria-label='See History' title='History'>
            <HistoryIcon />
        </a>
        <a className={styles.menuLink} href='#' aria-label='Go Settings' title='Settings'>
            <Settings2Icon />
        </a>
        <a className={styles.menuLink} 
        href='#' 
        aria-label='Change Theme' 
        title='Theme' 
        onClick={handleThemeChange}>
        {nextThemeIcon[theme]}
        </a>
    </nav>
}