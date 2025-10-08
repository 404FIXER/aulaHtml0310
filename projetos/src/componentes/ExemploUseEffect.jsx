import React, {useState, useEffect} from "react";

function ExemploUseEffect() {
    const [contador, setContador] = useState(0);

    useEffect( () => {
        document.title = `voce clicou ${contador} vezes`;
    });

    return (
        <div>
            <p>Você clicou {contador} vezes</p>
            <button onClick={() => setContador(contador + 1)}>clique aqui</button>
        </div>
        
        
    );
}

export default ExemploUseEffect;