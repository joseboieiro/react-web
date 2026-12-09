import Image from 'next/image'
import Link from 'next/link'
import ContadorPersonalizado from '@/components/ContadorPersonalizado/ContadorPersonalizado'

interface TecnologiaCardProps {
    index: number
    title: string
    image: string
}

export default function TecnologiaCard({ index, title, image }: TecnologiaCardProps) {
    return (
        <div className="bg-white p-4 rounded-xl flex flex-col items-center gap-2">
            <Link href={`/tecnologias/${index}`} className="flex flex-col items-center gap-2">
                <Image src={`/tecnologias/${image}`} alt={title} width={80} height={80} unoptimized />
                <h3 className="font-bold">{title}</h3>
            </Link>
            <ContadorPersonalizado title={title} />
        </div>
    )
}
