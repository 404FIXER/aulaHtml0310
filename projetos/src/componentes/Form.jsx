import {useState} from "react"

function Form() {
    const [value, setValue] = useState("")
    const handleSubmit = (evento) => {
        evento.preventDefault();
        console.log("Formulario Enviado", value)

    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={value} 
            onChange={(e) => setValue(e.target.value)}
            placeholder= "Preencher o campo" />
            <button type= "submit"> enviar
            </button>
        </form>
    )
}
export default Form