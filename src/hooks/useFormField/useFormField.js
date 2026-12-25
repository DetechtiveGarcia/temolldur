import { useState } from 'react'

export function useFormField(initialValue = '', validate = () => ''){
    const [value, setValue] = useState(initialValue);
    const [isTouched, setIsTouched] = useState(false);

    const error = isTouched ? validate(value) : '';

    return {
        value,
        error,
        onChange: (e) => setValue(e.target.value),
        onBlur: () => setIsTouched(true)
    }

}