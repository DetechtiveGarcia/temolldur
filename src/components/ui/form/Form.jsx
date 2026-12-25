import styles from './Form.module.css'
import { FormInput } from '../input'
import { useEffect } from 'react';
import { useFormField } from '../../../hooks/useFormField/useFormField';

const required = (v) => (v ? '' : 'Obligatoriskt fält');

export default function Form(){

    let firstName = useFormField('', required);
    let lastName = useFormField('', required);

    useEffect(() => console.log(`${firstName.value} ${lastName.value}`), [firstName.value, lastName.value])

    return (
        <form action="" className={styles.form}>
            <div className={styles.formRow}>
                <FormInput label='Förnamn' field={firstName} />
                <FormInput label='Efternamn' field={lastName} />
            </div>
        </form>
    )
}