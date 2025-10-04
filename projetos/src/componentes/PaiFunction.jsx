import React from 'react'
import FilhoFunction from './FilhoFunction'

function PaiFunction() {

const handleChildClick = () => {
    console.log("Clicou no botão do elemento filho")
}

  return (
    <div>
        <button onClick={handleChildClick}> Pai Function</button>
        <FilhoFunction onChieldClick={handleChildClick}></FilhoFunction>
    </div>

  )

}

export default PaiFunction