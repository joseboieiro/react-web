import tecnologias from '@/app/data/tecnologias.json';
import TecnologiaCard from '@/components/TecnologiaCard/TecnologiaCard';

export default function Page() {
    return (
        <>
            <h2>Tecnologias Exploradas</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
                {tecnologias.map((tecnologia, i) => (
                    <TecnologiaCard key={i} index={i} title={tecnologia.title} image={tecnologia.image} />
                ))}
            </div>
        </>
    )
}
