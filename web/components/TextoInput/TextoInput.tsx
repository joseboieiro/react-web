'use client'
import { useState } from 'react'

export default function Input(){
    const [texto, setTexto] = useState<string>('');

    return (
        <div>
            <input type='text' className='bg-white p-2 rounded' 
            placeholder='Escreve aqui...' 
            value={texto} 
            onChange={(e) => setTexto(e.target.value)}/>
            <p>Escreveste: {texto}</p>
        </div>
    )
}