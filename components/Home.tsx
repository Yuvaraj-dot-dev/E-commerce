import { useRouter } from 'next/router'
import React from 'react'
import Header from './common/Header'
import ProductList from '@/components/Products/ProductList'

const Home = () => {
    const router = useRouter()

    return (
        <div className='relative'>
            <ProductList />
        </div>
    )
}

export default Home
