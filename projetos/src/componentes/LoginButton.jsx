import React from 'react'
import Button from './Button'

function LoginButton ({loggedId}) {

  return (
    <div>{loggedId ? <button> sair</button> : <button>Entrar</button>}</div>
  )
}


export default LoginButton