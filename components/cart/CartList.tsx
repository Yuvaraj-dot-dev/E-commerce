'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/router';
import { useSelector } from 'react-redux';

// const fetchCartByUser = async (userId: number) => {
//     const res = await fetch(`https://dummyjson.com/carts/user/${userId}`);
//     if (!res.ok) {
//         const error = await res.json();
//         throw new Error(error.message || 'Failed to fetch cart');
//     }
//     const data = await res.json();
//     return data.carts[0]; // Assuming first cart is current
// };

const Cart = () => {
    const router = useRouter();
    const userId = useSelector((state: any) => state.UserState.user.id);
    const cart = useSelector((state: any) => state.CartState.cart);

    // const {
    //     data: cart,
    //     isLoading,
    //     isError,
    //     error,
    // } = useQuery({
    //     queryKey: ['cart', userId],
    //     queryFn: () => fetchCartByUser(userId),
    // });

    console.log('cart', cart)

    // if (isLoading) {
    //     return <div className="text-center p-10">Loading cart...</div>;
    // }

    // if (isError || !cart) {
    //     return (
    //         <div className="text-center p-10 text-red-500">
    //             Error loading cart: {(error as Error)?.message}
    //         </div>
    //     );
    // }

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">
            <h1 className="text-2xl font-bold mb-6 text-center">Your Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {cart.products.map((item: any, index: number) => (
                        <div
                            key={item.id}
                            className="flex flex-col md:flex-row items-center bg-white p-4 rounded shadow"
                        >
                            <img
                                src={item.thumbnail}
                                alt={item.title}
                                className="w-24 h-24 object-cover rounded mr-0 md:mr-4 mb-4 md:mb-0"
                            />
                            <div className="flex-1 w-full">
                                <h2 className="text-lg font-semibold">{item.title}</h2>
                                <div className="flex flex-col sm:flex-row justify-between mt-2">
                                    <div className="text-sm">Qty: {item.quantity}</div>
                                    <p className="text-sm font-medium mt-2 sm:mt-0">
                                        ${item.price.toFixed(2)} x {item.quantity} ={' '}
                                        <span className="font-bold">${item.total.toFixed(2)}</span>
                                    </p>
                                </div>
                            </div>
                            <button className="mt-4 md:mt-0 md:ml-4 text-red-500 hover:underline text-sm">
                                Remove
                            </button>
                        </div>
                    ))}
                </div>

                {/* Cart Summary */}
                <div className="bg-white p-6 rounded shadow h-fit">
                    <h3 className="text-xl font-semibold mb-4">Summary</h3>
                    <div className="flex justify-between text-sm mb-2">
                        <span>Subtotal</span>
                        <span>${cart.total.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                        <span>Discount</span>
                        <span className="text-green-600">
                            -${(cart.total - cart.discountedTotal).toFixed(2)}
                        </span>
                    </div>
                    <hr className="mb-4" />
                    <div className="flex justify-between font-semibold text-lg mb-6">
                        <span>Total</span>
                        <span>${cart.discountedTotal.toFixed(2)}</span>
                    </div>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition duration-200">
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
