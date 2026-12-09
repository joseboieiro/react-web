import tecnologias from '@/app/data/tecnologias.json';
import TecnologiaDetailsCard from '@/components/TecnologiaDetailsCard/TecnologiaDetailsCard';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// Gera uma página para cada tecnologia: /tecnologias/0, /tecnologias/1, ...
export function generateStaticParams() {
    return tecnologias.map((_, i) => ({ id: String(i) }))
}

export default async function TecnologiaPage({ params }: PageProps<'/tecnologias/[id]'>) {
    const { id } = await params
    const tecnologia = tecnologias[Number(id)]

    if (!tecnologia) notFound()

    return (
        <>
            <Link href="/tecnologias">← Voltar</Link>
            <TecnologiaDetailsCard
                title={tecnologia.title}
                image={tecnologia.image}
                description={tecnologia.description}
                rating={tecnologia.rating}
            />
        </>
    )
}
