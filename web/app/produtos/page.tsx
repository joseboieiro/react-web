'use client'
import useSWR from 'swr'
import { Product } from '@/models/interfaces'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'
import { Spinner } from '@/components/ui/spinner'

async function fetcher(url: string) {
    const res = await fetch(url)

    if (!res.ok) {
        throw new Error(`Erro ${res.status}: não foi possível carregar os produtos`)
    }

    return res.json()
}

export default function ProdutosPage() {
    const { data: products, error, isLoading } = useSWR<Product[]>('https://deisishop.pw.deisi.ulusofona.pt/products', fetcher)

    if (isLoading) return <Spinner className="size-8" />
    if (error) return <p>{error.message}</p>

    return (
        <>
            <h2>Produtos</h2>
            <div className="grid grid-cols-2 gap-4 mt-4">
                {products?.map((product) => (
                    <ProdutoCard key={product.id} product={product} />
                ))}
            </div>
        </>
    )
}