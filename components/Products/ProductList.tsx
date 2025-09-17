import { useQuery } from '@tanstack/react-query'
import React from 'react'
import ProductCard from '@/components/Products/ProductCard'

const ProductsPage = () => {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['products'],
        queryFn: () =>
            fetch('https://fakestoreapi.com/products').then((res) => res.json()),
    })

    if (isLoading) return <div className="text-center py-10">Loading...</div>
    if (isError)
        return (
            <div className="text-center text-red-500 py-10">
                Error: {(error as Error).message}
            </div>
        )

    return (
        <div className="pt-[70px] grid gap-2 p-4 grid-cols-[repeat(auto-fit,minmax(250px,1fr))]">
            {data?.map((item: any) => (
                <ProductCard key={item.id} item={item} />
            ))}
        </div>
    )
}

export default ProductsPage
