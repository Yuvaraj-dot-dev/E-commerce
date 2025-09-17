import { useRouter } from 'next/router'
import React from 'react'
import { useSelector } from 'react-redux'

const Header = () => {
    const router = useRouter()

    const user = useSelector((state: any) => state?.UserState?.user);
    console.log('ussr', user)

    return (
        <header className="bg-blue-600 h-[50px] fixed w-full z-50 flex justify-around items-center text-white px-4">
            <span className="font-semibold text-lg hover:cursor-pointer" onClick={() => router.push('/')}>Home</span>
            <input
                id="search"
                type="text"
                placeholder="Search product what you want today?"
                className="p-1 rounded text-black w-1/3"
                aria-label="Search products"
            />

            <span className="cursor-pointer">Favorite</span>
            <span className="cursor-pointer" onClick={() => router.push(`/cart`)}>Cart</span>
            <button
                onClick={() => router.push('/login')}
                className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-blue-100"
            >
                {user ? user?.username : 'login'}
            </button>
        </header>
    )
}

export default Header
