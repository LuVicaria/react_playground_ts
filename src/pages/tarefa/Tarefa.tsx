import { useState, useEffect } from "react";

function Tarefa() {

    const [completed, setCompleted] = useState(false);
    const [tarefa, setTarefa] = useState('');

    useEffect(() => {
        if (completed) {
            setTarefa('Parabéns! Você concluiu a tarefa!');
        }
    }, [completed]);

    return (
        <div>
            <h3>Componente Tarefa</h3>
            <h2>{tarefa}</h2>
            <p>Conclua a tarefa</p>
            <button onClick={() => setCompleted(true)}>Concluir Tarefa</button>
        </div>
    )
}

export default Tarefa