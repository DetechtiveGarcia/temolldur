import styles from './Logo.module.css'

export default function Logo(){
    return(
        <a href="#home" className={styles.temoll}>Temoll<span className={styles.dur}>dur</span></a>
    )
}