// pages/products/[id].tsx

import { useRouter } from 'next/router'
import { useQuery } from '@tanstack/react-query'
import ProductDetail from '@/components/Products/ProductDetail'

const ProductPage = () => {
    const router = useRouter()
    const { id } = router.query

    const { data, isLoading, isError } = useQuery({
        queryKey: ['product', id],
        queryFn: () =>
            fetch(`https://fakestoreapi.com/products/${id}`).then((res) => res.json()),
        enabled: !!id,
    })

    if (isLoading) return <p className="text-center mt-10">Loading...</p>
    if (isError) return <p className="text-center text-red-500 mt-10">Failed to load product</p>

    return <ProductDetail product={data} />
}

export default ProductPage
