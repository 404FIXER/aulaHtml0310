import React from 'react'
import{ useEffect } from 'react';
import{ useState } from "react";


function timer() {
    const [segundos, setSegundos] = useState(0);
    useEffect( () =>{
        const intervalid = setInterval(()=>{
            setSegundos((segundos) => segundos + 1);
        }, 1000)


    return () => clearInterval(intervalid);

    }, []);
   
    return <div>timer: {segundos} segundos,</div>;
}

export default timer