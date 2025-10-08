import React from 'react'
import react, { useContext } from "react";
import {MeuContexto} from "../contexts/MeuContexto";

const ValorContexto = () => {

    const mensagem = useContext(MeuContexto);

  return <div> O Valor do Contexto é: {mensagem}</div>;
  
};

export default ValorContexto;