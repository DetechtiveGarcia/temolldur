import styles from './Form.module.css'
import { FormInput } from '../input'
import { useFormField } from '../../../hooks/useFormField/useFormField';

const required = (v) => (v ? '' : 'Obligatoriskt fält');

export default function Form(){

    const firstName = useFormField('', required);
    const lastName = useFormField('', required);

    return (
        <form action="" className={styles.form}>
            <div className={styles.formRow}>
                <FormInput label='Förnamn' field={firstName} />
                <FormInput label='Efternamn' field={lastName} />
            </div>
        </form>
    )
}