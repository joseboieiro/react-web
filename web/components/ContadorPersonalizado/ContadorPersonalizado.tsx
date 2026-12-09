'use client'
import { useEffect, useState } from 'react'

interface ContadorPersonalizadoProps {
    title: string
}

export default function ContadorPersonalizado({ title }: ContadorPersonalizadoProps) {
    const [likes, setLikes] = useState<number>(0)

    // A chave do localStorage depende do title, assim cada tecnologia tem os seus likes
    const chave = `likes-${title}`

    // Ler os likes guardados (só no browser, depois de o componente montar)
    useEffect(() => {
        const guardado = localStorage.getItem(chave)
        // eslint-disable-next-line react-hooks/set-state-in-effect
        if (guardado !== null) setLikes(Number(guardado))
    }, [chave])

    function darLike() {
        const novo = likes + 1
        setLikes(novo)
        localStorage.setItem(chave, String(novo))
    }

    return (
        <button className="bg-blue-200 px-3 py-1 rounded" onClick={darLike}>
            👍 {likes}
        </button>
    )
}
