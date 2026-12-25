import { useState } from "react";
import { FormInput } from ".";

export default {
    title: 'Form/Form Input',
    component: FormInput,
    parameters: { layout: 'centered' }
}

export const Default = {
    render: function Render () {

        const [value, setValue] = useState('');

        function handleInputChangeTypeText(e) {
            setValue(e.target.value)      
        }

        return <FormInput label="Förnamn" type="text" onChange={handleInputChangeTypeText} value={value} />
    }
};