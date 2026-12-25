import { useId } from "react"

export default function FormInput({ label, type, onChange }){
    
    if(!onChange){
        return <p>onChange-function missing</p>
    }

    if(typeof onChange !== 'function'){
        return <p>onChange prop is not of a function</p>
    }

    const id = useId()
    
    return(
        <label htmlFor={id}>
            {label}
            <input type={type} />
        </label>
    )
}