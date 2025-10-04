import{ useState} from "react";


function MeuComponente() {
    const[nome, setNome] = useState('');

    function handleNomeChange(event){
        setNome(event.target.value);

    }
    return (

        <div>

        <input type="text" value={nome} onChange={handleNomeChange} />
        <p> Ola, {nome} </p>
        
        </div>
        

    );
}
export default MeuComponente;
