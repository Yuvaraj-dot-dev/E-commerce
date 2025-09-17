import { loginUser } from '@/store/user/UserSlice'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/router'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'


const Signup = () => {
    const router = useRouter()

    const dispatch = useDispatch();

    // Form state
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        age: '',
        email: '',
        password: '',
    })

    // Mutation function (POST request)
    const { isPending, isError, mutate } = useMutation({
        mutationFn: async () => {
            const response = await fetch('https://dummyjson.com/users/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                throw new Error('Signup failed');
            }

            const data = await response.json();
            console.log(data);
            return data;
        },
        onSuccess: (data) => {
            console.log('Signup successful:', data);
            dispatch(loginUser(data))
            router.push('/Login');
        },
        onError: (error) => {
            console.error('Signup error:', error);
        },
    })

    // Handle form submit
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        mutate() // trigger the mutation
    }

    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">
            <form
                className="bg-white p-6 rounded-lg shadow-md w-80 flex flex-col gap-4"
                onSubmit={handleSubmit}
            >
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Name
                    </label>
                    <input
                        id="name"
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your name"
                    />
                </div>

                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your email"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="mt-1 block w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your password"
                    />
                </div>

                <button
                    type="submit"
                    className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors"
                    disabled={isPending}
                >
                    {isPending ? 'Signing up...' : 'Sign Up'}
                </button>

                {isError && (
                    <p className="text-sm text-red-500">Signup failed. Try again.</p>
                )}

                <div>
                    <span className="text-sm font-medium text-black">Already have an account?</span>{' '}
                    <button
                        type="button"
                        className="text-purple-600"
                        onClick={() => router.push('./Login')}
                    >
                        Login
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Signup
