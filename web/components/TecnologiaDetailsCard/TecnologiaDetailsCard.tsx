import Image from 'next/image'
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado'

interface TecnologiaDetailsCardProps {
    title: string
    image: string
    description: string
    rating: number
}

export default function TecnologiaDetailsCard({ title, image, description, rating }: TecnologiaDetailsCardProps) {
    return (
        <div className="bg-white p-6 rounded-xl flex flex-col items-center gap-3">
            <Image src={`/tecnologias/${image}`} alt={title} width={150} height={150} unoptimized />
            <h2 className="text-2xl">{title}</h2>
            <p>{description}</p>
            <p>{'⭐'.repeat(rating)}</p>
            <ContadorPersonalizado title={title} />
        </div>
    )
}
