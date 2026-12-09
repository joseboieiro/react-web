'use client'
import { useEffect, useState } from 'react'

export default function Relogio(){
    const [hora, setHora] = useState<Date | null>(null)

    useEffect(() =>
    {
        const id = setInterval(() => {
            setHora(new Date());
        }, 1000);

        return () => clearInterval(id);
    }, []);

    if(hora === null) return <span>--:--:--</span>
    
    return <span>{hora.toLocaleTimeString('pt-PT')}</span>;
}