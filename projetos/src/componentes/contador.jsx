import React from 'react'

function contador() {
    const [estado, dispatch] = useReducer(reducer, estadoInicial);

  return (
    <div>

  
    Contagem: {estado.contador}
    
    <button onClick={() =>  dispatch({ tipo: "incrementar"})}>
    Incrementar
    </button>
    <button onClick={() =>  dispatch({ tipo: "decrementa"})}>
        Decrementar
    </button>
    <button onClick={() => dispatch({ tipo: "resetar"})}>Resetar</button>
    
    </div>
  );
}

export default contador