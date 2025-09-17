import Image from 'next/image'
import { useRouter } from 'next/router';
import React from 'react';
import { addItemToCart } from "@/store/cart/CartThunks";

import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch } from '@/store/Store' // adjust path as needed

const ProductCard = ({ item }: { item: any }) => {
    const { title, price, image, rating, id } = item;

    const user = useSelector((state: any) => state.UserState.user)

    const router = useRouter()

    const dispatch = useDispatch<AppDispatch>() // <-- typed dispatch

    const addToCart = (product: any) => {
        dispatch(addItemToCart({
            userId: 1,
            product: {
                id: product.id,
                quantity: 1,
            },
        }))
    }

    return (
        <div
            className="rounded-lg shadow-md p-5 bg-white hover:shadow-lg transition-shadow flex flex-col justify-between"
            onClick={() => router.push(`/products/${id}`)}
        >
            <div>

                <Image
                    src={image}
                    alt={title}
                    height={200}
                    width={200}
                    className="object-contain mx-auto"
                />
            </div>
            <div className="mt-4">
                <span className="text-md font-semibold w-fit">{title} -</span>
                <span className="text-green-600 font-bold"> ${price}</span>
            </div>
            <div className="mt-2 flex justify-between">
                <span>Rating ({rating.count})</span>
                <button
                    className='bg-blue-600 px-2 py-1 rounded-md text-white'
                    onClick={(e) => {
                        e.stopPropagation();
                        addToCart(item);
                    }}
                >
                    Add
                </button>
            </div>
        </div>
    )
}

export default ProductCard
