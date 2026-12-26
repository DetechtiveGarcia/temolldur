import styles from './ListenSection.module.css';

export default function ListenSection(){
    return(
        <section id="listen" className={styles.listenSection}>
            <p>Nu spelas</p>
            <h2>Kärleks-album</h2>
            <p>Ett album dedikerat med kärlek</p>
            <p>Skriven och komponead av Temolldur</p>
            <p>Tryck på play ▶ och låt musiken flöda i öronen.</p>
        </section>
    )
}