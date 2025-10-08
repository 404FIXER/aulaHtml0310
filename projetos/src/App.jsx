import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Welcome from './componentes/Welcome'
import Bomdia from './componentes/Bomdia'
import Descricao from './componentes/Descricao'
import Cachorro from './componentes/Cachorro'
import MeuComponente from './componentes/MeuComponente'
import Button from './componentes/Button'
import PaiFunction from './componentes/PaiFunction'
import Form from './componentes/Form'
import RenderCondicional from './componentes/RenderCondicional'
import LoginButton from './componentes/LoginButton'
import MegAlerta from './componentes/MegAlerta'
import BotaoAzul from './componentes/BotaoAzul'
import BotaoEstilizado from './componentes/BotaoEstilizado'
import ExemploUseEffect from './componentes/ExemploUseEffect'
import Timer from './componentes/timer'
import ValorContexto from './componentes/ValorContexto'
import ComponenteFilho from './componentes/ComponenteFilho'
import contador from './componentes/contador'
import DisplayWindowSize from './componentes/displaywindowSize'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Welcome></Welcome>
    <Bomdia></Bomdia>
    <Descricao nome="Gabriel" idade={19} />
    <Cachorro nome="ted" raca="algumacoisa" />
    <MeuComponente></MeuComponente>
    <Button></Button>
    <PaiFunction></PaiFunction>
    <Form></Form>
    <RenderCondicional user="gabriel"/>
    <LoginButton loggedId="Gabriel"></LoginButton>
    <MegAlerta mensagem="Olá"></MegAlerta>
    <BotaoAzul></BotaoAzul>
    <BotaoEstilizado></BotaoEstilizado>
    <ExemploUseEffect></ExemploUseEffect>
    <Timer></Timer>
    
    <DisplayWindowSize></DisplayWindowSize>
    </>
  )
}

export default App
