function Button(){
    const handleClick = (num) => {
        console.log("Clicou", num)
    };

    return (
        <div>
            <button onClick={handleClick}>eventos</button>
            <button onClick={() => handleClick(5)}>Eventos 2</button>
        </div>
        
    )

    
}
export default Button
