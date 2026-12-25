import { useEffect, useState } from "react";
import { FormInput } from ".";

export default {
    title: 'Form/Form Input',
    component: FormInput,
    parameters: { layout: 'centered' }
}

export const Default = {
    render: () => {

        const [value, setValue] = useState('');

        function handleInputChangeTypeText(e) {
            setValue(e.target.value)      
        }
        
        useEffect(() => console.log(value), [value])

        return <FormInput label="Förnamn" type="text" onChange={handleInputChangeTypeText} value={value} />
    }
};