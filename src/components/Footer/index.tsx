import styles from './styles.module.css';

export function Footer() {
    return <footer className={styles.footer}>
        <a href=''>Understand how the Pomodoro technique works</a>
            <a href="https://developerjonathansilva.com" target="_blank" rel="noopener noreferrer">
            Chronos Pomodoro Jonathan Silva's &copy; {new Date().getFullYear()} Developed By Jonathan for React Learning
        </a>
    </footer>
}