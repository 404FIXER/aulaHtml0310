import React from "react"
import useWindowSize  from  "../hooks/useWindowSize";

function displaywindowSize() {
    const {width, height} = useWindowSize();

    return(
        <div>
            <p>A Largura da janela é: {width}px</p>
            <p>A altura da janela é: {height}px</p>
        </div>
    );
}
export default displaywindowSize;
