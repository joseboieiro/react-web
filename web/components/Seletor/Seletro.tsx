'use client'
import { useState } from "react"

const tecnologias = ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Node.js']

export default function Seletor(){
    const [escolhida, setEscolhida] = useState<string>(tecnologias[0]);

    return(
        <div className="flex flex-col gap-2">
            <select className="bg-white p-2 rounded" value={escolhida} 
            onChange={(e) => setEscolhida(e.target.value)}>
                {tecnologias.map((tec) => (
                    <option key={tec} value={tec}>{tec}</option>
                ))}
            </select>
            <p>Escolheste: {escolhida}</p>
        </div>
    )
}