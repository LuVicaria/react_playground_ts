import { useState } from "react";

function Contador() {

    const [valor, setValor] = useState(0);

    function handleIncrement() {
        setValor(valor + 1);
    }

    function handleDecrement() {
        setValor(valor - 1);
    }

    return (
        <div>
            <h2>Componente Contador</h2>
            {/* The image shows "Contador: 0" so I'll adjust the text */}
            <p>Contador: {valor}</p>
            {/* Button for Incrementing (Incrementar) */}
            {/* The image shows the blue background buttons, which usually means adding classNames, but I'll use the button text from the image */}
            <button onClick={handleIncrement}>Incrementar</button>
            
            {/* Button for Decrementing (Decrementar) */}
            <button onClick={handleDecrement}>Decrementar</button>
        </div>
    )
}

export default Contador