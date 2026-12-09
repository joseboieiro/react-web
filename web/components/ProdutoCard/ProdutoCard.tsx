import Image from 'next/image'
import { Product } from '@/models/interfaces'
import { Button } from '@/components/ui/button'

interface ProdutoCardProps {
    product: Product
}

export default function ProdutoCard({product} : ProdutoCardProps){
    return(
        <div className="bg-white p-4 rounded-xl flex flex-col items-center gap-2">
                <Image 
                    src={`https://deisishop.pw.deisi.ulusofona.pt${product.image}`}
                    alt={product.title}
                    width={150}
                    height={150}
                />
                <h3 className='font-bold'>{product.title}</h3>
                <p>{product.category}</p>
                <p>{product.price} €</p>
                <Button>Comprar</Button>
        </div>
    )
}