import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>CreatiVibe.</div>
            <div className={styles.navLinks}>
                <Link href="#features" className={styles.link}>Features</Link>
                <Link href="#community" className={styles.link}>Community</Link>
                <Link href="#pricing" className={styles.link}>Pricing</Link>
                <Link href="#about" className={styles.link}>About</Link>
            </div>
            <button className={styles.ctaButton}>Get Started</button>
        </nav>
    );
}
