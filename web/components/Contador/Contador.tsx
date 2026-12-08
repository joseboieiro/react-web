'use client'
import { useEffect, useState } from 'react'

export default function Contador() {
    const [count, setCount] = useState<number>(0);
    const [history, setHistory] = useState<number[]>([]);

    // Ler os valores guardados no localStorage.
    // Tem de ser num useEffect porque o localStorage só existe no browser
    // (no servidor não existe), por isso só lemos depois do componente montar.
    useEffect(() => {
        const countGuardado = localStorage.getItem('count');
        const historyGuardado = localStorage.getItem('history');
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (countGuardado !== null) setCount(Number(countGuardado));
        if (historyGuardado !== null) setHistory(JSON.parse(historyGuardado));
    }, []);

    function atualizar(novo: number) {
        if (novo < 0 || novo > 10) return; // limite [0 - 10]
        const novoHistory = [...history, novo];
        setCount(novo);
        setHistory(novoHistory);
        // Guardar no localStorage
        localStorage.setItem('count', String(novo));
        localStorage.setItem('history', JSON.stringify(novoHistory));
    }

    function cor() {
        if (count <= 3) return 'text-red-600';
        if (count <= 7) return 'text-yellow-600';
        return 'text-green-600';
    }

    return (
        <div className="bg-white p-4 m-3 rounded-xl flex flex-col items-center gap-3">
            <p className={`text-5xl font-bold ${cor()}`}>{count}</p>

            <div className="flex gap-2">
                <button className="bg-blue-200 px-3 py-1 rounded disabled:opacity-50"
                    onClick={() => atualizar(count - 1)} disabled={count <= 0}>
                    -1
                </button>
                <button className="bg-blue-200 px-3 py-1 rounded"
                    onClick={() => atualizar(0)}>
                    Reset
                </button>
                <button className="bg-blue-200 px-3 py-1 rounded disabled:opacity-50"
                    onClick={() => atualizar(count + 1)} disabled={count >= 10}>
                    +1
                </button>
            </div>

            <div>
                <p>Histórico:</p>
                <ul className="list-disc pl-5">
                    {history.map((valor, i) => (
                        <li key={i}>{valor}</li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
