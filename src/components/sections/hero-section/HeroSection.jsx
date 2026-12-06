import styles from './HeroSection.module.css'

export default function HeroSection(){
    return (
        <section id="hero" className={styles.heroSection}>
            <div className={styles.heroHeading}>
                <span>3 album ute nu</span>
                <h1>temolldur</h1>
                <p>Gitarr, rapp och sång från hemma studio</p>
            </div>
        </section>
    )
}