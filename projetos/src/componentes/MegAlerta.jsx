import React from 'react'

function MegAlerta({mensagem}) {
  return (
    mensagem ? <div>Aviso: {mensagem}</div> : null
    )
}

export default MegAlerta