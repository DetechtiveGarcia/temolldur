import styles from './Flex.module.css'

export default function Flex({ children }){
    return <div className={styles.flexContainer}>{children}</div>
}