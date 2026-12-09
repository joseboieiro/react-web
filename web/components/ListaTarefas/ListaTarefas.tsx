'use client'

import { useState } from 'react'

export default function ListaTarefas() {
    const [tarefas, setTarefas] = useState<string[]>([])
    const [nova, setNova] = useState<string>('')
    const [emEdicao, setEmEdicao] = useState<number | null>(null)
    const [textoEditado, setTextoEditado] = useState<string>('')

    function adicionar() {
        if (nova.trim() === '') return;
        setTarefas([...tarefas, nova]);
        setNova('');
    }

    function apagar(indice: number) {
        setTarefas(tarefas.filter((tarefa, i) => i !== indice));
    }

    function editar(indice: number) {
        setEmEdicao(indice);
        setTextoEditado(tarefas[indice]);
    }

    function guardar() {
        if (textoEditado.trim() === '') return;
        setTarefas(tarefas.map((tarefa, i) => i === emEdicao ? textoEditado : tarefa));
        setEmEdicao(null);
    }

    function mostrarTarefas() {
        return tarefas.map((tarefa, i) => (
            <li key={i}>
                {emEdicao === i ? (
                    <div className='flex flex-row gap-2'>
                        <input className='bg-white p-1 rounded' type='text' value={textoEditado}
                            onChange={(e) => setTextoEditado(e.target.value)} />
                        <button onClick={guardar}>Guardar</button>
                        <button onClick={() => setEmEdicao(null)}>Cancelar</button>
                    </div>
                ) : (
                    <div className='flex flex-row gap-2'>
                        <p>{tarefa}</p>
                        <button onClick={() => editar(i)}>Editar</button>
                        <button onClick={() => apagar(i)}>Apagar</button>
                    </div>
                )}
            </li>
        ))
    }


    return (
        <div className='flex flex-col gap-2'>
            <input className="bg-white p-2 rounded" type='text' value={nova} onChange={((e) => setNova(e.target.value))} />
            <button onClick={adicionar}>Inserir</button>
            <ul>
                {mostrarTarefas()}
            </ul>
        </div>
    )
}